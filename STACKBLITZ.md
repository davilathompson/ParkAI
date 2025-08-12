# Running ParkAI in StackBlitz

## Quick Start

1. **Wait for dependencies to install** - This may take a few moments
2. **Run the app**: `npm run dev`
3. **Open the preview** - Click on the preview tab or use the provided URL

## Troubleshooting

If you encounter the esbuild error:

1. **Clear and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Use alternative start command**:
   ```bash
   npm run start
   ```

3. **Check Node version** - Ensure you're using Node 16+ in StackBlitz

## StackBlitz Features

- **Live Preview**: See changes in real-time
- **Terminal Access**: Full npm and git commands available
- **File Editing**: Edit any file directly in the browser
- **Dependency Management**: Automatic package installation

## Common Issues

- **Port conflicts**: StackBlitz handles this automatically
- **Hot reload**: Should work out of the box
- **Build errors**: Check the terminal for detailed error messages

## Alternative Commands

If `npm run dev` fails, try:
- `npm start`
- `npx vite`
- `npx vite --host` 