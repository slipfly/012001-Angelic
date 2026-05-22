import gulp from 'gulp'
const { task, series } = gulp

import { copyAssets, copyAssetsDev } from './utils/gulp/assets.mjs'
import { serve } from './utils/gulp/serve.mjs'
import { createIndex } from './utils/gulp/createIndex.mjs'
import { cleanDelivery, zipDelivery } from './utils/gulp/delivery.mjs'
import { thumbnailsSeries } from './utils/gulp/thumbnails.mjs'
import { babelCompile, babelCompileJsFiles, copy } from './utils/gulp/babel.mjs'
import { compileTemplates } from './utils/gulp/templates.mjs'
import { cssSeries } from './utils/gulp/css.mjs'
import { jsSeries } from './utils/gulp/js.mjs'
import { createSlidesJson } from './utils/gulp/jsonCompiler.mjs'
import { getExcel, convertExcelToJson } from './utils/gulp/excel.mjs'
import { renameFolders } from './utils/gulp/renameFolders.mjs'
import { updatePugTitles } from './utils/gulp/updateTitles.mjs'

task('get-json', createSlidesJson) // create primary json
task('excel', getExcel) // create excel table for bayer
task('excel-to-json', convertExcelToJson) // create secondary json from table

task('rename', async function () {
    return await renameFolders();
});

task('retitle', updatePugTitles)

task('thumbs', thumbnailsSeries)
task('assets', series(
    copyAssets,
    compileTemplates,
    cssSeries,
    jsSeries,
))

task('dev-assets', series(copyAssetsDev, compileTemplates, cssSeries, jsSeries))

task(
    'default',
    series(
        'dev-assets',
        // 'thumbs',
        createIndex,
        serve
    )
)

task(
    'delivery',
    series(thumbnailsSeries, cleanDelivery, zipDelivery)
)

task('compile', series(copy, babelCompileJsFiles, babelCompile))
