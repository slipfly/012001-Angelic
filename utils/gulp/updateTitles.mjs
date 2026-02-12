import gulp from 'gulp'
import through from 'through2'
import path from 'path'
import fs from 'fs';
import { path as _path } from './config.mjs'

export function updatePugTitles() {
    return gulp.src(_path.src + '/slides/**/*.pug')
        .pipe(through.obj(function (file, enc, cb) {
            if (file.isNull() || file.isStream()) {
                return cb(null, file);
            }

            // Get the folder name (one level up from the file)
            const folderPath = path.dirname(file.path);
            const folderName = path.basename(folderPath);

            // Skip if folder is '_partials' or file is not directly in a folder under src
            if (folderName === '_partials') {
                return cb(null, file);
            }

            let contents = file.contents.toString();

            // Find and replace the title block
            // This regex looks for "block title" then any whitespace, then "title" and captures everything after it on the same line
            const updatedContents = contents.replace(
                /(block title\s*\n\s*title\s*).*$/m,
                `$1${folderName}`
            );

            file.contents = Buffer.from(updatedContents);
            cb(null, file);
        }))
        .pipe(gulp.dest(_path.src + '/slides/'));
}