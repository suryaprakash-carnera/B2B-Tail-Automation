class loginpage {
  


  constructor(page) {
    this.page = page;

    this.emailinput= page.locator('input[id="email"]'); // locator for email input field and emailinput is a variable
    this.passwordinput= page.locator('input[type="password"]'); // locator for password input field and passwordinput is a variable
    this.loginbutton= page.locator('button[type="submit"]'); // locator for login button and loginbutton is a variable
  }



  
/* async b2bloginpage() {
   await this.page.goto(process.env.BASE_URL); // navigate to login page using baseURL from environment variable
  } */

  async login(email, password) { //email and password are parameters for login function
    await this.emailinput.fill(email);   // fill email input field with email parameter
    await this.passwordinput.fill(password); // fill password input field with password parameter
    await Promise.all([
   // this.page.waitForNavigation(),  // wait for redirect

    this.loginbutton.click() // click login button  
    ]);
  }
    
  
}
module.exports = { loginpage };