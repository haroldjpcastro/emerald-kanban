/**
 * EmeraldFlow Kanban — Google Apps Script Backend
 * Serves index.html and provides per-project Google Drive sync & sharing.
 * No API keys, client secrets, or encryption keys are stored in source.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('EmeraldFlow — Multi-Project Kanban & Drive Sync')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Returns the active Google user's email when authorized.
 */
function getActiveUserInfo() {
  var email = '';
  try {
    email = Session.getActiveUser().getEmail() || '';
  } catch (e) {
    email = '';
  }
  return { email: email };
}

/**
 * Saves or updates a single project JSON file in Google Drive and shares
 * it with project Owners & Collaborators (app-enforced role locks).
 * @param {string} projectJson
 * @returns {{driveFileId: string, syncedAt: string}}
 */
function syncProjectToDrive(projectJson) {
  var proj = JSON.parse(projectJson);
  var fileName = 'EmeraldKanban_' + proj.id + '.json';
  var file = null;

  if (proj.driveFileId) {
    try {
      file = DriveApp.getFileById(proj.driveFileId);
    } catch (e) {
      file = null;
    }
  }

  if (!file) {
    var existing = DriveApp.getFilesByName(fileName);
    if (existing.hasNext()) {
      file = existing.next();
    }
  }

  var payload = JSON.stringify(proj, null, 2);
  if (file) {
    file.setContent(payload);
  } else {
    file = DriveApp.createFile(fileName, payload, MimeType.PLAIN_TEXT);
  }

  // Share with co-owners and collaborators (excluding placeholder emails)
  if (Array.isArray(proj.participants)) {
    var activeEmail = (Session.getActiveUser().getEmail() || '').toLowerCase();
    proj.participants.forEach(function (pt) {
      var email = (pt.email || '').trim().toLowerCase();
      if (!email || email.indexOf('@example.com') !== -1 || email === activeEmail) return;
      try {
        file.addEditor(email);
      } catch (err) {
        // Ignore invalid or unshareable external addresses
      }
    });
  }

  return {
    driveFileId: file.getId(),
    syncedAt: new Date().toISOString()
  };
}

/**
 * Loads all accessible EmeraldKanban_*.json project files from Google Drive.
 * @returns {Array<Object>}
 */
function loadProjectsFromDrive() {
  var results = [];
  var files = DriveApp.searchFiles("title contains 'EmeraldKanban_' and trashed = false");
  while (files.hasNext()) {
    var file = files.next();
    try {
      var content = file.getBlob().getDataAsString();
      var parsed = JSON.parse(content);
      if (parsed && parsed.id && Array.isArray(parsed.rows)) {
        parsed.driveFileId = file.getId();
        results.push(parsed);
      }
    } catch (e) {
      // Skip malformed files
    }
  }
  return results;
}

/**
 * Moves a deleted project's Drive JSON file to Trash.
 * @param {string} fileId
 */
function trashDriveFile(fileId) {
  if (!fileId) return { ok: false };
  try {
    DriveApp.getFileById(fileId).setTrashed(true);
    return { ok: true };
  } catch (e) {
    return { ok: false };
  }
}
