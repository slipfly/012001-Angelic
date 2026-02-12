import fs from 'fs'
import path from 'path';
import { path as _path } from './config.mjs'
import { promisify } from 'util'

// Promisify fs functions for async/await
const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);
const rename = promisify(fs.rename);

// Configuration
const config = {
    sourceDir: _path.src + '/slides', // Change this to your directory
    searchString: 'Reproductive_1_2026',           // String to search for in folder names
    replaceString: 'General_1_2026',          // String to replace with
    verbose: true                         // Set to false to suppress console output
};

export async function renameFolders() {
    try {
        console.log(`🔍 Searching in directory: ${config.sourceDir}`);
        console.log(`📝 Looking for: "${config.searchString}"`);

        // Read all items in the source directory
        const items = await readdir(config.sourceDir);

        console.log(`📁 Total items found: ${items.length}`);

        let renameCount = 0;

        // Process each item
        for (const item of items) {
            const itemPath = path.join(config.sourceDir, item);
            const itemStat = await stat(itemPath);

            if (itemStat.isDirectory()) {

                // Check if it's a directory and contains the search string
                if (itemStat.isDirectory() && item.includes(config.searchString)) {

                    // Create new folder name by replacing the string
                    const newName = item.replace(config.searchString, config.replaceString);
                    const newPath = path.join(config.sourceDir, newName);

                    // Rename the folder
                    await rename(itemPath, newPath);
                    renameCount++;

                    if (config.verbose) {
                        console.log(`📤 Renamed: "${item}" → "${newName}"`);
                    }
                }
            }
        }

        if (config.verbose) {
            console.log(`\n✅ Renaming complete! ${renameCount} folder(s) renamed.`);
        }

        return renameCount;

    } catch (error) {
        console.error('❌ Error during renaming:', error);
        throw error;
    }
}