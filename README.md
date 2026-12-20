# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

## Deployment

After running `npm run build`, you'll have a `dist` folder containing your built application. To deploy this to a server, you have several options:

1. **Static file hosting**: Upload the contents of the `dist` folder to any static file hosting service (e.g., GitHub Pages, Netlify, Vercel, AWS S3, etc.)

2. **Web server**: If you have access to a web server, you can upload the contents of the `dist` folder to your web server's document root directory. Make sure your server is configured to serve the index.html file for all routes (for SPA routing).

3. **Node.js server**: You can also run your built application with a simple Node.js server using Express or similar framework, serving the static files from the `dist` folder.

4. **Docker**: If you're using Docker, you can create an image that serves the contents of the `dist` folder using nginx or a similar web server container.

5. **SSH upload**: To upload via SSH, you can use tools like:
   - `scp` command: `scp -r dist/ user@server:/path/to/destination`
   - `rsync`: `rsync -avz dist/ user@server:/path/to/destination`
   - File transfer clients like WinSCP (Windows), Cyberduck (Mac), or FileZilla

## SSH Deployment Example

To upload your built application using SSH, you can use one of these commands:

```bash
# Using scp (secure copy)
scp -r dist/* user@your-server-ip:/var/www/html/

# Using rsync (recommended for incremental updates)
rsync -avz dist/ user@your-server-ip:/var/www/html/
```

Replace `user@your-server-ip` with your actual SSH credentials and `/var/www/html/` with the appropriate destination path on your server.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
