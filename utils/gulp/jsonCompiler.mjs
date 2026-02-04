import fs from 'fs'
import path from 'path';
import { path as _path } from './config.mjs'

// [
//     {
//         "Name": "XARELTO_FP_2025_3_ksar_fp_01",     
//          "FullPath": "XARELTO_FP_2025_3_ksar_fp_01",
//          "ProductId": "dbi_ext_177", 
//     },

const JSON_FILENAME = 'slides.json'
const PRODUCT_ID = '' //поменять

export function createSlidesJson() {
    return new Promise((resolve, reject) => {
        try {
            const files = fs.readdirSync(_path.dist, { withFileTypes: true });

            // Get directories (excluding 'shared' folder)
            const slideFolders = files
                .filter(dirent =>
                    dirent.isDirectory() &&
                    dirent.name.toLowerCase() !== 'shared'
                )
                .map(dirent => dirent.name);

            const slides = slideFolders.map(folderName => {
                return {
                    Name: folderName,
                    FullPath: folderName,
                    ProductId: PRODUCT_ID
                };
            });

            const jsonData = JSON.stringify(slides, null, 2);

            const outputFilename = JSON_FILENAME;
            const outputPath = path.join(_path.dist, outputFilename);

            fs.writeFileSync(outputPath, jsonData);
            console.log(`✓ Created ${outputFilename} with ${slides.length} slides`);

            resolve();
        } catch (error) {
            console.error('Error creating slides JSON:', error);
            reject(error);
        }
    });
}