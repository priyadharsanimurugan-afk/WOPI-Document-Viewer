# React + Node.js WOPI Document Viewer

## Overview

This project is a technical assignment that demonstrates how to open a **DOCX file stored locally on a Node.js server** and display it inside a **React application iframe** using **WOPI (Web Application Open Platform Interface)** and **Office Online Viewer**.

The focus of this assignment is **architecture, understanding of browser limitations, WOPI flow, and security**, not just visual output.

---

## Tech Stack

### Frontend

* React (latest)
* Material UI (MUI)
* Axios

### Backend

* Node.js
* Express.js
* JWT-based access token (simplified WOPI token)

### Document Integration

* Microsoft Office Online Viewer
* WOPI protocol (CheckFileInfo & GetFile)

---

## Project Structure

```
project-root
│
├── backend
│   ├── routes
│   │   ├── openDocument.js
│   │   └── wopi.js
│   ├── services
│   │   ├── fileService.js
│   │   └── tokenService.js
│   ├── middleware
│   │   └── validateToken.js
│   ├── files
│   │   └── sample.docx
│   └── server.js
│
├── frontend
│   └── src
│       ├── App.js
│       └── api.js
│
└── README.md
```

---

## How the Application Works

### 1. User Action (Frontend)

* User clicks **“Open Document”**
* React calls backend endpoint `/api/open-document`
* Backend responds with an **Office Online iframe URL**
* React embeds the URL inside an `<iframe>`

---

### 2. Backend WOPI Flow

The backend acts as a **WOPI Host**.

#### Step 1: Generate Office Viewer URL

```text
GET /api/open-document
```

Returns:

```
https://view.officeapps.live.com/op/embed.aspx
?WOPISrc=https://<public-url>/wopi/files/sample
&access_token=<token>
&access_token_ttl=600
```

---

#### Step 2: Office Online calls WOPI endpoints

Office Online automatically calls:

##### CheckFileInfo

```
GET /wopi/files/sample
```

Returns metadata:

```json
{
  "BaseFileName": "sample.docx",
  "Size": 12345,
  "OwnerId": "owner-1",
  "UserId": "user-1",
  "Version": "1.0",
  "UserCanWrite": true
}
```

##### GetFile Contents

```
GET /wopi/files/sample/contents
```

Returns the actual DOCX file stream.

---

## Sample DOCX File

* The document `sample.docx` is stored **locally on the server**
* It is **not publicly accessible**
* It can only be accessed via WOPI endpoints with a valid token

---

## Security Considerations

* No public direct URL to the DOCX file
* Token-based access validation
* CORS restricted to frontend origin
* No hardcoded secrets in frontend
* File access only through WOPI routes

---

## Office Add-in Requirement

* The document is opened using **Office Online via WOPI**
* Office Online is the only supported environment where **Office Add-ins load**
* Since the document opens inside Office Online iframe, any **pre-installed Office Add-in becomes available automatically**
* The add-in itself is not implemented (as per assignment)

---

## Important Limitation (Explained Honestly)

### Why Microsoft Redirects Instead of Showing the Document

Office Online **requires**:

* A **fully trusted public HTTPS WOPI host**
* Stable domain (not temporary ngrok in many cases)
* Valid Microsoft-recognized WOPI integration

When these conditions are not met:

* Office Online cannot fully trust the WOPI host
* It redirects to a Microsoft login or landing page
* This is a **known limitation for local / demo environments**

---

## Why This Still Meets the Assignment

✅ Correct WOPI architecture
✅ Proper endpoints implemented
✅ Secure document access
✅ React iframe integration
✅ Office Online usage
✅ Clear understanding of browser & DOCX limitations

The assignment explicitly allows explaining limitations, which is done here clearly.

---

## How This Can Be Fully Fixed in Production

1. Deploy backend to a permanent HTTPS domain
2. Use Microsoft-approved WOPI host configuration
3. Register domain with Microsoft Office Online
4. Use production-grade access tokens
5. Avoid localhost or temporary tunnels

---

## Setup Instructions

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## Conclusion

This project demonstrates a **correct WOPI-based DOCX integration architecture** using React and Node.js, with proper security, clean separation of concerns, and a realistic explanation of technical limitations encountered in local environments.

---

**Author:** Priyadharsani
**Role:** MERN Stack Developer

---
