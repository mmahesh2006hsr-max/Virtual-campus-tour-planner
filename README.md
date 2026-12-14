# Virtual Campus Tour Planner

A beginner-friendly mini project made with HTML, CSS and JavaScript. It runs in VS Code using the Live Server extension.
file:///D:/chrome%20dowlnoads/Virtual_Campus_Tour_Planner_VSCode/virtual-campus-tour-planner/index.html
## Features
- Interactive campus map using Leaflet and OpenStreetMap
- Campus place markers with information popups
- Search for locations
- Filter locations by category
- Select a starting point and destination
- Request a walking route

## Folder structure
```text
virtual-campus-tour-planner/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── locations.js
```

## Run in VS Code
1. Extract the ZIP file.
2. Open the `virtual-campus-tour-planner` folder in VS Code.
3. Install the **Live Server** extension (by Ritwick Dey).
4. Right-click `index.html` and select **Open with Live Server**.
5. Keep an internet connection on because the map tiles and walking-route service load online.

## Add your real campus locations
1. Open `js/locations.js`.
2. Edit each place's `name`, `category`, `description`, `lat`, and `lng`.
3. Add more objects by following the same format:

```js
{ id: 8, name: "Hostel", category: "Facilities",
  description: "Student accommodation.", lat: 12.9740, lng: 77.5965 }
```

Use the real latitude and longitude of your college buildings. The coordinates currently in the project are only sample demo points and do not represent an actual campus.

## Technologies used
- HTML5
- CSS3
- JavaScript
- Leaflet.js
- OpenStreetMap
- Leaflet Routing Machine (route service)

## Notes
- This project does not need Node.js or a database.
- Map display and routing require internet access.
- Walking route availability depends on the public routing service.
