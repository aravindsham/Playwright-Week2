import {test, expect} from "@playwright/test"

test("learn parabank locators",async ({page}) => {

await page.goto('https://parabank.parasoft.com/parabank/index.htm')

// click forgot login link using getByRole()
await page.getByRole('link',{name:'Forgot login info?'}).click()

//click Parabank logo using getByAltText()
await page.getByAltText('ParaBank').click()

//click location using getByText()
await page.getByText('Locations').first().click()

//click search icon using getByRole()
await page.getByRole('button').nth(5).click();

//Enter search using getByplaceholder()
await page.getByPlaceholder('Search here').fill('Chennai');   
})

