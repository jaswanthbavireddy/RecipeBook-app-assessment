Recipe Book Application - Full-Stack
Project
This is a complete web application that displays a large collection of recipes. It was built with
a Node.js/Express backend, a React frontend, and a MongoDB database, fulfilling all the
requirements.

1. 
 & Key Libraries
   This project was built using the MERN stack and several key libraries to achieve its
   functionality.
   ● Backend:
   ○ Node.js: JavaScript runtime environment.
   ○ Express.js: Web framework for building the API.
   ○ Mongoose: Object Data Modeling (ODM) library for MongoDB.
   ○ Cors: Package to enable cross-origin requests.
   ● Frontend:
   ○ React.js: Library for building the user interface.
   ○ Axios: For making API requests to the backend.
   ○ Material-UI (MUI): We used this popular library for several UI components:
   ■ @mui/material/Rating: For the star ratings.
   ■ @mui/material/Drawer: For the side-panel detail view.
   ■ @mui/icons-material: For the icons used in the drawer and fallback screen.
   ● Database:
   ○ MongoDB: NoSQL database (used via MongoDB Atlas cloud service).
2. How to Get the Code
   First, you need to download the project files from GitHub to your computer. Open your
   terminal and run this command:
   git clone https://github.com/YourUsername/your-repository-name.git
   cd your-repository-name
   (Remember to replace YourUsername/your-repository-name with the actual URL of your
   repository.)
3. How to Run the Project
   This project has two parts: a backend (the server) and a frontend (the website). You will need
   to run them in two separate terminals.
   Backend (The Server)
   The backend handles the database and the API.
4. Go to the backend folder:
   cd backend
5. Install the necessary packages:
   The package.json file will automatically install express, mongoose, and cors.
   npm install
6. Set up the Database (MongoDB Atlas - Free Tier):
   Follow these steps to set up the database.
   ○ Step A: Create a Free Account
   ■ Go to the MongoDB Atlas Website and create a free account.
   ○ Step B: Create a Free Cluster
   ■ Once logged in, create a new project and then click "Build a Database".
   ■ Choose the Free "Shared" plan. You can keep the default settings for the cloud
   provider (e.g., AWS) and region.
   ■ It will take a few minutes for your cluster to be created.
   ○ Step C: Create a Database User and Allow Network Access
   ■ In your new cluster, go to the "Database Access" section on the left menu. Click
   "Add New Database User", create a username and password, and give the user
   "Read and write to any database" permissions. Remember this password!
   ■ Next, go to the "Network Access" section. Click "Add IP Address" and then
   select "Allow Access from Anywhere". This will allow your computer to connect
   to the database.
   ○ Step D: Get Your Connection String
   ■ Go back to your "Database" overview and click the "Connect" button on your
   cluster.
   ■ Select "Drivers".
   ■ Copy the connection string provided. It will look like
   mongodb+srv://<username>:<password>@...
   ○ Step E: Configure the Project
   ■ Open the backend/server.js file.
   ■ Find the line: const mongoURI =
   'PASTE_YOUR_MONGODB_CONNECTION_STRING_HERE';
   ■ Paste your connection string, replacing <password> with the password you
   created in Step C. Also, add a database name (like recipesDB) before the ?, for
   example: ...mongodb.net/recipesDB?retryWrites=true...
7. Start the server:
   node server.js
   (This command starts the Node.js server. It will now be running and listening on
   http://localhost:5000.)
   Frontend (The Website)
   The frontend is the visual part of the application that you see in the browser.
8. Go to the frontend folder:
   cd frontend
9. Install the necessary packages:
   The main npm install command will install React and all its base packages. You will also
   need to install the specific libraries we used for UI and API calls.
   npm install axios
   npm install @mui/material @emotion/react @emotion/styled
   npm install @mui/icons-material
10. Start the website:
    npm start
    (This command starts the React development server. The website will automatically open
    in your browser at http://localhost:3000.)
11. How This Project Fulfills the Requirements
    This application includes all the features required by the assignment:
    ● Requirement 1: Table Display
    ○ ✅ Recipes are rendered in a clean, easy-to-read table.
    ○ ✅ Long recipe titles are automatically truncated with "..." to keep the layout neat.
    ○ ✅ The numerical rating for each recipe is displayed as visual star ratings.
    ○ ✅ All required columns (Cuisine, Total Time, Serves) are present.
    ● Requirement 2: Detailed View Drawer
    ○ ✅ Clicking on any recipe in the table opens a side-panel drawer with full details.
    ○ ✅ The drawer includes a description, an expandable cook/prep time section, and a
    full nutrients table.
    ● Requirement 3: Field-Level Filters
    ○ ✅ A comprehensive search panel allows users to filter recipes by Title, Cuisine,
    Rating, Total Time, and Serves.
    ○ ✅ The frontend uses the /search API to retrieve data based on user input.
    ● Requirement 4: Customizable Pagination
    ○ ✅ Users can navigate through pages using "Previous" and "Next" buttons.
    ○ ✅ Users can choose to display 15, 25, or 50 results per page via a dropdown.
    ● Requirements 5 & 6: Fallback Screens
    ○ ✅ If no data is found on initial load, or if a search returns no results, a nicely
    designed fallback screen with a message (Nice to Have) is displayed.
12. How to Test the API
    You can test the backend API endpoints directly by pasting these URLs into your web browser.
    Get All Recipes (with pagination)
    This gets a list of all recipes. You can change the page and limit numbers to see different
    results.
    ● URL: http://localhost:5000/api/recipes?page=1&limit=15
    Search for Recipes
    This searches for recipes that match specific rules. You can combine any of the filters.
    ● To search by title:
    http://localhost:5000/api/recipes/search?title=cake
    ● To search by rating (e.g., greater than or equal to 4.5):
    http://localhost:5000/api/recipes/search?rating=>=4.5
    ● To search by total time (e.g., less than or equal to 60 minutes):
    http://localhost:5000/api/recipes/search?total_time=<=60
    ● To combine filters (e.g., find "Chicken" recipes that serve 4):
    http://localhost:5000/api/recipes/search?title=chicken&serves=4


## Project Outputs
Here are some outputs of the final application, showcasing the key features.

**Main Table View with Filters**
![Main Table View](outputs/main-table-view.png)

**Detail Drawer View**
![Detail Drawer View](outputs/detail-drawer-view.png)

**Customizable Pagination**
![Pagination Controls](outputs/pagination-controls.png)

**Fallback Screen for No Results**
![Fallback Screen](outputs/fallback-screen.png)

**search and filter output**
![search and filter](outputs/search-and-filter.png)

**APi search Output1**
![Api Output1](outputs/api-test-example1.png)

**APi search Output2**
![Api Output2](outputs/api-test-example2.png)