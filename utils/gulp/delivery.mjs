import gulp from 'gulp';
const { src, dest, series } = gulp;
import {deleteAsync as del} from 'del'
import vinylPaths from 'vinyl-paths'
import zip from 'gulp-zip'
import {path as _path} from './config.mjs'

/*
 * Tasks
 */
import {thumbnailsSeries} from './thumbnails.mjs'

import data from '../../src/data/data.json' with {type: 'json'}
import { rename } from 'node:fs'

export function cleanDelivery(done) {
    const s = src('./delivery/*', {read: false}).pipe(vinylPaths(del))
    console.log('done? cleanDelivery')
    done()
    return s
}

export function zipDelivery() {
    const projectName = data.project_title.replace(/ /g, '_');
    const deliveryFolder = './delivery/' + projectName;

    return src('./dist/**/*')
        .pipe(dest(deliveryFolder))
        .on('end', () => {
            return src(deliveryFolder + '/**/*', { base: './delivery' })
                .pipe(zip(projectName + '.zip'))
                .pipe(dest('./delivery'));
        });
}

/*
 * Tasks
 */
export const deliverySeries = series(
    thumbnailsSeries,
    cleanDelivery,
    zipDelivery
)
