import gulp from 'gulp'
const { src, dest } = gulp
import imagemin from 'gulp-imagemin'
import imageminMozjpeg from 'imagemin-mozjpeg'
import imageminOptipng from 'imagemin-optipng'

import { path } from './config.mjs'
import rename from 'gulp-rename'

// File types
const type = {}
type.img = '.{jpeg,jpg,png,gif,svg,cur,ico}'
type.font = '.{eot,ttf,otf,woff,woff2,svg}'
type.video = '.{mp4,ogv,webm}'
type.audio = '.{wav,mp3}'
type.pdf = '.pdf'

export function copyAssets(cb) {
    console.log('📁 Starting copyAssets task...');

    // Shared assets
    console.log('📤 Copying shared assets (images, fonts, videos, PDFs)...');
    src(
        [
            path.src + '/shared/images/**/*' + type.img,
            path.src + '/shared/fonts/**/*' + type.font,
            path.src + '/shared/video/**/*' + type.video,
            path.src + '/shared/pdf/*' + type.pdf,
        ],
        { base: path.src }
    )
        .on('data', (file) => {
            console.log(`  📄 Processing shared file: ${file.relative}`);
        })
        .pipe(
            imagemin([
                imageminMozjpeg({ quality: 85, progressive: true }),
                imageminOptipng({ optimizationLevel: 5 }),
            ])
        )
        .on('end', () => {
            console.log('✅ Shared assets optimization complete');
        })
        .pipe(dest(path.dist))
        .on('end', () => {
            console.log('✅ Shared assets copied to dist folder');
        });

    // Slide assets
    console.log('📤 Copying slide assets...');
    src([path.src + '/slides/**/*' + type.img], {
        base: path.src + '/slides',
    })
        .on('data', (file) => {
            console.log(`  📄 Processing slide file: ${file.relative}`);
        })
        .pipe(
            imagemin([
                imageminMozjpeg({ quality: 85, progressive: true }),
                imageminOptipng({ optimizationLevel: 5 }),
            ])
        )
        .on('end', () => {
            console.log('✅ Slide assets optimization complete');
        })
        .pipe(dest(path.dist))
        .on('end', () => {
            console.log('✅ Slide assets copied to dist folder');
            console.log('🎉 copyAssets task completed successfully!');
        });

    cb();
}

export function copyAssetsDev(cb) {
    console.log('🚀 DEV: Copying assets without optimization...');
    src([
        path.src + '/shared/**/*' + type.img,
        path.src + '/shared/**/*' + type.font,
        path.src + '/shared/**/*' + type.video,
        path.src + '/shared/**/*' + type.pdf,
    ], { base: path.src })
        .pipe(dest(path.dist))
        .on('end', cb);

    src([
        path.src + '/slides/**/*' + type.img,
    ], { base: path.src + '/slides' })
        .pipe(dest(path.dist))
        .on('end', cb);
}