// Google Apps Script (V8 runtime)
// Deploy this as a Web App with "Anyone" access

function doPost(e) {
  try {
    // Parse the incoming JSON data
    const data = JSON.parse(e.postData.contents);

    // Get the active spreadsheet (the one this script is bound to)
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // If this is the first entry, add headers
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email', 'Name', 'Zip Code', 'Home', 'Discovery Source']);
    }

    // Add the form data with timestamp
    const timestamp = new Date().toLocaleString();
    sheet.appendRow([
      timestamp,
      data.email || '',
      data.name || '',
      data.zipcode || '',
      data.home || '',
      data.discoverySource || '',
    ]);

    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (optional - for testing)
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'active',
      message: 'Form handler is running'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
