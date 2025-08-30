# BTN
SELECT * FROM PageAction WHERE actionName = 'ButtonClick' SINCE 30 minutes ago

# API
SELECT * FROM PageAction WHERE actionName IN ('API_Call', 'API_Error') SINCE 30 minutes ago
