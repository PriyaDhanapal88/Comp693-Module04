import path from 'path'
import { fileURLToPath } from 'url'

import webpack from 'webpack'
const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)
const isProduction ='production'

const config={
    entry:{
       employees: './src/employees.jsx',
    },
    output:{
        filename: 'employees.bundle.js',
        path:path.resolve(__dirname,'public'),
    },
    module:{
        rules:[
            {
                test:/\.jsx?$/,
               
                loader:'babel-loader',

            },

        ],
    },

mode:'development',
devtool:'source-map'

}

export default function(){
 if(isProduction){

    config.mode='production'
 }
 else{

    config.mode='development'
 }

return config

}