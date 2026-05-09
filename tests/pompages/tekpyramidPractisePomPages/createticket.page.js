import { text } from "node:stream/consumers"

class createticket{
    constructor(page){
        this.subje=page.locator("#subject")
        this.tasktype=page.locator("//select[@name='tasktype']")
        this.priority=page.locator("//select[@name='priority']")
        this.description=page.locator("//textarea[@name='description']")        
    }

//Business logic
async createticket_logic(subj,desc){
await this.subje.fill()
await this.tasktype.selectOption({value:'billing'})
await this.priority.selectOption({value:'important'})
await this.description.fill()
}
}
export default createticket
