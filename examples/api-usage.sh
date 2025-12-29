#!/bin/bash

# API Usage Examples for AI Web Browser

API_URL="http://localhost:3000"

echo "AI Web Browser - API Examples"
echo "=============================="
echo ""

# 1. Create a new session
echo "1. Creating new browser session..."
SESSION_RESPONSE=$(curl -s -X POST $API_URL/api/sessions)
SESSION_ID=$(echo $SESSION_RESPONSE | jq -r '.sessionId')
echo "Session ID: $SESSION_ID"
echo ""

# 2. Navigate to a URL
echo "2. Navigating to example.com..."
curl -s -X POST $API_URL/api/sessions/$SESSION_ID/navigate \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}' | jq '.'
echo ""

# 3. Get page content
echo "3. Getting page content..."
curl -s -X GET $API_URL/api/sessions/$SESSION_ID/content | jq '.content | {title, url}'
echo ""

# 4. Chat with AI about the page
echo "4. Chatting with AI..."
curl -s -X POST $API_URL/api/sessions/$SESSION_ID/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is this page about?"}' | jq '.response'
echo ""

# 5. Summarize the page
echo "5. Summarizing page..."
curl -s -X GET $API_URL/api/sessions/$SESSION_ID/summarize | jq '.summary'
echo ""

# 6. Extract information
echo "6. Extracting information..."
curl -s -X POST $API_URL/api/sessions/$SESSION_ID/extract \
  -H "Content-Type: application/json" \
  -d '{"query": "What are the main headings on this page?"}' | jq '.result'
echo ""

# 7. Execute an autonomous task
echo "7. Executing autonomous task..."
curl -s -X POST $API_URL/api/sessions/$SESSION_ID/task \
  -H "Content-Type: application/json" \
  -d '{
    "task": "Navigate to the documentation link if available",
    "maxSteps": 5
  }' | jq '.'
echo ""

# 8. Take a screenshot
echo "8. Taking screenshot..."
SCREENSHOT=$(curl -s -X GET $API_URL/api/sessions/$SESSION_ID/screenshot | jq -r '.screenshot')
echo "Screenshot captured (base64): ${SCREENSHOT:0:50}..."
echo ""

# 9. Analyze with vision
echo "9. Analyzing page with vision..."
curl -s -X POST $API_URL/api/sessions/$SESSION_ID/analyze \
  -H "Content-Type: application/json" \
  -d '{"query": "What are the main visual elements on this page?"}' | jq '.result'
echo ""

# 10. List all sessions
echo "10. Listing all sessions..."
curl -s -X GET $API_URL/api/sessions | jq '.'
echo ""

# 11. Close the session
echo "11. Closing session..."
curl -s -X DELETE $API_URL/api/sessions/$SESSION_ID | jq '.'
echo ""

echo "Done! All API examples completed."
