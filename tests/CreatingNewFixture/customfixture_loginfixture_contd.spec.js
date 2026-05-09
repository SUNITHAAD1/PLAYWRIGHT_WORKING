import {test} from "../CreatingNewFixture/loginfixture.spec"

test("login action with custom fixture",async({loginfixture,page})=>{
        await page.getByText('Without placeholder').click();
    })