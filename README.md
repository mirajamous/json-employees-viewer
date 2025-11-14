# JSON Employees Viewer

This project is a simple web application that fetches and displays employee information from a public JSON file. It is built using **HTML**, **CSS**, **JavaScript**, and **jQuery**.

---

## Features
- Fetches employee data from an external JSON API  
- Displays employee photo, name, shortname, reknown, and bio  
- Responsive card layout  
- Clean UI using custom CSS  
- Easy to customize and extend  

---

## Preview
Each employee is displayed as a card containing:

- Circular profile image  
- Full name  
- Shortname  
- Reknown description  
- Biography text  

![preview Image](./images/preview.png)

---

## Technologies Used
- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **jQuery**
- **Fetch API**

---
## How It Works

The script uses the Fetch API to retrieve JSON data:

```javascript
fetch("https://gist.githubusercontent.com/planetoftheweb/.../data.json")
  .then(response => response.json())
  .then(data => { /* create DOM elements */ });
```

Then it dynamically creates HTML elements using jQuery and appends them inside `.container`.

---

## Run the Project

Simply open **index.html** in your browser:
```
double-click index.html
```

