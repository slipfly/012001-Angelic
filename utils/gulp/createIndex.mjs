import fs from 'node:fs'
const { writeFileSync } = fs
import { path as _path } from './config.mjs'
import data from '../../src/data/data.json' with {type: 'json'}

export function createIndex(done) {
    let str =
        `<!DOCTYPE html><head><meta charset="utf-8"><title>
        ${data.project_title}
        </title></head><body style="margin: 0; padding: 0; display: flex; align-items: center; justify-content: center;">
        
    </body><script> document.location = 'General_1_2026_main/index.html';</script></html>`;
    writeFileSync(_path.dist + '/index.html', str)
    done()
}
