#!/bin/bash

# Vehicle Listing Website - Mac Launcher
# Opens the website in your default browser

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Path to the index.html file
HTML_FILE="$SCRIPT_DIR/index.html"

# Check if the HTML file exists
if [ ! -f "$HTML_FILE" ]; then
    echo "Error: index.html not found at $HTML_FILE"
    exit 1
fi

# Open the HTML file in the default browser
echo "Opening Vehicle Listing Website..."
open "$HTML_FILE"

echo "✅ Website opened in your default browser!"
