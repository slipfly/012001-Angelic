import ExcelJS from 'exceljs'; 
import { path as _path } from './config.mjs'
import path from 'path'
import fs from 'fs';
import xlsx from 'xlsx';

export function getExcel(done) {
    const baseDir = _path.dist;
    const outputDir = './delivery/'
    const outputFile = path.join(outputDir, 'table.xlsx');

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Thumbnails');

    // Set column widths
    worksheet.columns = [
        { header: 'Thumbnail', key: 'thumb', width: 20 },
        { header: 'SlideName', key: 'name', width: 20 }
    ];

    // Add header row
    worksheet.getRow(1).font = { bold: true };

    const folders = fs.readdirSync(baseDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory() && dirent.name !== 'shared')
        .map(dirent => dirent.name);

    let rowNumber = 2; // Start from row 2 (after header)

    // Process each folder sequentially
    const processFolders = async () => {
        for (const folder of folders) {
            const thumbPath = path.join(baseDir, folder, 'thumb.png');

            if (fs.existsSync(thumbPath)) {
                const row = worksheet.getRow(rowNumber);

                // Add folder name to second column
                row.getCell('name').value = folder;

                try {
                    // Add image to first column
                    const imageId = workbook.addImage({
                        filename: thumbPath,
                        extension: 'png',
                    });

                    // Position the image in the cell
                    worksheet.addImage(imageId, {
                        tl: { col: 0, row: rowNumber - 1 }, // top-left corner (0-based)
                        br: { col: 1, row: rowNumber },     // bottom-right corner
                        editAs: 'oneCell', // Anchor image to one cell
                    });

                    // Set row height to accommodate image
                    row.height = 100;

                } catch (error) {
                    console.warn(`Could not add image from ${thumbPath}:`, error.message);
                    row.getCell('thumb').value = `[Image: ${folder}/thumb.png]`;
                }

                rowNumber++;
            }
        }

        // Save the workbook
        await workbook.xlsx.writeFile(outputFile);
        console.log(`Created ${outputFile} with ${rowNumber - 2} image entries`);
        done();
    };

    processFolders().catch(error => {
        console.error('Error creating Excel file:', error);
        done(error);
    });
}

export function convertExcelToJson() {
    return new Promise((resolve, reject) => {
        try {
            // Paths
            const excelPath = _path.src + '/data/table.xlsx';
            const outputPath = './delivery/slides.json';

            // Read the Excel file
            const workbook = xlsx.readFile(excelPath);

            // Get the first sheet (assuming data is in the first sheet)
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];

            // Convert to JSON (array of arrays)
            const rawData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

            // Remove the header row (first row)
            const dataRows = rawData.slice(1);

            // Transform data to desired structure
            const transformedData = dataRows.map(row => {
                // Excel columns are 0-indexed in the array
                // Column 2 = index 1 (2nd column)
                // Column 5 = index 4 (5th column)
                // Column 6 = index 5 (6th column)

                const name = row[1] || ''; // 2nd column
                const productId = row[4] || ''; // 5th column
                const productName = row[5] || ''; // 6th column

                return {
                    Name: String(name),
                    FullPath: String(name), // Same as Name
                    ProductId: String(productId),
                    ProductName: String(productName)
                };
            });

            // Filter out any completely empty rows
            const filteredData = transformedData.filter(item =>
                item.Name || item.ProductId || item.ProductName
            );

            // Write to JSON file
            fs.writeFileSync(
                outputPath,
                JSON.stringify(filteredData, null, 2),
                'utf8'
            );

            console.log(`✓ Converted ${filteredData.length} rows to JSON`);
            resolve();

        } catch (error) {
            console.error('Error converting Excel to JSON:', error);
            reject(error);
        }
    });
}