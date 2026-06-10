# Document Processor App

A full-stack document processing application built with .NET 10, React,
Azure Blob Storage, and Claude AI.

## Features

- Upload text documents via a React frontend
- Store files securely in Azure Blob Storage
- AI-powered summarisation using Claude (Anthropic)
- RESTful .NET Core Web API backend

## Tech Stack

**Backend**

- ASP.NET Core 10 Web API
- Azure Blob Storage SDK
- Anthropic Claude SDK (Haiku model)

**Frontend**

- React 18 with Vite
- Fetch API for HTTP calls

## Project Structure

-DocumentProcessor/
-DocumentProcessorAPI/ → .NET Core Web API
-DocProcessor.Web/ → React frontend

## Getting Started

### Prerequisites

- .NET 10 SDK
- Node.js 18+
- Azure Storage account
- Anthropic API key

### Backend setup

1. Clone the repo
2. Copy `appsettings.example.json` to `appsettings.json`
3. Fill in your Azure and Anthropic credentials
4. Run `dotnet run` from `DocumentProcessorAPI`

### Frontend setup

1. `cd DocProcessor.Web`
2. `npm install`
3. `npm run dev`
