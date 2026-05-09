import {test} from "@playwright/test"
import fs from "fs"
import path from "path"
let datafile=fs.readFileSync("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DataDrivernTesting/testdata/simpledata.json")      // it contains JSON object
let data=JSON.parse(datafile)                               // after parsing it contains java script
// import data from "C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DataDrivernTesting/testdata/simpledata.json"                                              
test(" reading data from json",async({page})=>{

    console.log(data);
})

test.only(" multiple data from json",async({page})=>{
   for(let d in data){
   console.log(d);  
   }
})