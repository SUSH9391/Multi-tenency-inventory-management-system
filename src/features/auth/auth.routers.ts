// in auth signup, login, signout, getusers, refreshtoken, accesstoken, getuserbyid, getuserbyphone
// resetpassword, updateuserdetails,forgotpassword
//under user we get the info that which shop he is registed with and which role he has in that shop
//we are supposed to use rate limiter for authentication system for login, signup, password reset and otp verification
//password hashing like bcrypt and argon2 are intensive and cpu heavy so when attackers are bruteforcing and guessing the passwords it can consume a lot of server's cpu and take down the entire app
//so ratelimiters can be used in middleware and we can either use express-rate-limit - IP based
//or rate-limiter-flexible - IP + username/email and counts only failed attempts
//my recommendation is to use upstash 3rd pary rate limiter that is low latency edge based and backed by redis


import {Router} from "express"
const router = Router()
//public routes
//signup

//login


//refreshtoken

//forgot-password

//reset-password

//protected

//logout

//getalluser

//getuserId
export default router;