# Intro to Express

## Setting up an Express Server:

1.  create a `server.js`
2.  in terminal, run: `npm init -y` - auto creates our package.json
3.  Update package.json with `"type": "module"`
4.  Download/Install Express into the current project `npm i express`
5.  create `.gitignore` in your root directory
6.  create `"dev": "nodemon server.js"` command (and install nodemon if not done globably)


## Route Anatomy:

![Route Anatomy](screenshots/route-anatomy.png)


## Response Methods (res.method()):

-   `res.send()` - sends basic strings and simple html

## Parameters:

-   specified in a route with a `:` before the parameter name.
-   parameter is a placeholder variable/value
-   paramaters are stored in the `req.params` object
-   a route can have as many parameters as you want
-   parameter routes (more ambiguous routes), should go at the bottom 