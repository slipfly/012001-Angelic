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

task('excel', getExcel)
task('excel-to-json', convertExcelToJson)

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
        'thumbs',
        createIndex,
        serve
    )
)

task(
    'delivery',
    series(createSlidesJson, thumbnailsSeries, cleanDelivery, zipDelivery)
)

task('compile', series(copy, babelCompileJsFiles, babelCompile))
