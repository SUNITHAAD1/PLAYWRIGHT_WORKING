
import {test} from "@playwright/test"


test.beforeAll("beforeAll",async({browser})=>{
    console.log("beforeAll  - used for data base connection");    
})

test.afterAll("afterAll",async({browser})=>{
    console.log("afterAll  - used to close data base connection");    
})

test.beforeEach("beforeEach",async({browser})=>{
    console.log("beforeEach  It is used for login credintals");    
})

test.afterEach("afterEach",async({browser})=>{
    console.log("afterEach - It is used for Logout");    
})


test("test1 @smoke",async({browser})=>{
    console.log("test1 executed");    
})


test("test2 {tag:'@smoke'}", async({browser})=>{
    console.log("test2 executed");

})

test("test3 @regression",async({browser})=>{
    console.log("test3 executed");    
})

test("test4",async({browser})=>{
    console.log("test4 executed");    
})
