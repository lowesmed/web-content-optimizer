# Web Content Optimizer

Optimize images and text for many different web use cases. Web Content Optimizer transforms large, high-resolution images to smaller versions for faster loading and makes sure your text fit the intended use optimally.

## Overview

Web Content Optimizer makes it easy for you to turn images and text into web-ready versions using recommendations for file size and character count.

### Vision
Web servers are filled to the brim with large, high-resolution images that slows down the page and most people doesn't even know why. Also web sepcific texts like meta titles, meta descriptions and headings are often too short, too long or poorly matched to the page they describe. Web Content Optimizer aims to be a quick and simple fix of both.

The vision is a small, focused tool where anyone building or maintaining a website can prepare images and text for the web in a few seconds without needing to know the technical details of image compression or the rules of thumb for SEO text lengths. A user only need to provide a URL to a JPEG image and click one button to get a compressed version with web optimized maximum file size or even multiple variants optimized for different screen sizes.

For text, the user gets immediate feedback on whether a meta title, meta description or H1 heading is too short, fine or too long, and whether the page title appears in the heading (which it should).

The tool is designed to stay simple and easy to extend in the future. It keeps the image and text logic separate from the user interface, so new content types and checks, such as more image formats or more text rules, can be added without rewriting the existing code. In the long run, the goal is to be a single place for making web content lighter, faster and better suited to its purpose.

### User Requirements

#### Images

- R1.1 Select a JPEG image from a url
- R1.2 Choose a max file size of the compressed image
- R1.3 Be able to download the compressed image
- R1.4 Get a message if the image couldn't be compressed
- R1.5 Generate 3 variants of the image with different widths
- R1.6 Download the compressed image variants

#### Text

- R2.1 Create a meta title (30-80 characters)
  - Get feedback when too short/ok/too long
- R2.2 Create a meta description (60-120 characters)
  - Get feedback when too short/ok/too long
- R2.3 Create an H1 heading (12-40 characters)
  - Get feedback when too short/ok/too long
  - Get feedback on whether the page title occurs in heading once, never or more than once
  - (Known limit: only single-word page titles are matched)

## Table of contents

- [Features](#features)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Project structure](#project-structure)
- [License & Author](#license--author)

## Features

### Images

- **Image URL** Load a JPEG from an URL.
- **Size limit:** Choose a maximum file size between 60-800 KB (default 400KB).
- **Variants:** Generate 3 compressed variants of the image with different widths.
- **Download:** Download the compressed image or variants.
- **Error message:** Get a message if the image couldn't be compressed.

### Text

- **Meta title, meta description and H1 heading:** Live feedback on length (too short/ok/too long).
- **Page title check:** Checks whether the page title occurs in the H1 heading once, never or more than once.

## Getting Started

### Prerequisites

**Node.js** version 24.12.0 or later (see `engines` in `package.json`).

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/lowesmed/web-content-optimizer.git
cd web-content-optimizer
npm install
```

The modules `glyphalyze` and `optipic` are installed from GitHub, so an internet connection is required.

### Run the app

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to test out the app.

To run a production build:

```bash
npm run build
npm start
```

## Testing

### Scripts

To run the apps automated unit tests you can use fhe following commands:

| Command                     | Description                  |
| --------------------------- | ---------------------------- |
| `npm run test`              | Run all unit tests once      |
| `npm run test:run testName` | Run specific unit tests once |
| `npm run test:watch`        | Run unit tests in watch mode |

### Included tests

| Test                             | Description                                    | Notes                                                                                                                                                                               |
| -------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `glyphalyze.smoke.test.ts`       | Test of the main dependent module              | - Creates an instance of the module this app depends heavily on and runs one of the featured functions to test that it works.                                                       |
| `ImageProcessingService.test.ts` | Test of the class integrating with Optipic     | - Integration tests using real compression, so they are slower. [Picsum photos](https://picsum.photos) is used as image URL, so tests might fail if this resource is not available. |
| `ImageController.test.ts`        | Test of the controller handling HTTP requests  | - Unit tests where the validator and the image processing service are mocked.                                                                                                       |
| `ImageUrlValidator.test.ts`      | Test of the image URL validation               |                                                                                                                                                                                     |
| `TextLengthChecker.test.ts`      | Test of the length feedback for texts          | - Tests the boundaries for too short/ok/too long.                                                                                                                                   |
| `TextWordOccursChecker.test.ts`  | Test of the page title check in the H1 heading | - Tests never, once and more than once, ignoring case.                                                                                                                              |

Tests of the user interface are done manually and are described in the test report.

### Results

Testing results are described in [TEST_REPORT.md](./TEST_REPORT.md).

## Project Structure

```text
web-content-optimizer
├─ app                                # Pages, layouts & API routes
├─ components                         # UI components
├─ controllers                        # Handles HTTP requests into service calls
├─ domain                             # Domain types, rules & errors
├─ lib                                # Client-side helpers
├─ services                           # App logic using the modules
├─ tests                              # Vitest tests
├─ public                             # Public resources (images etc)
├─ package.json                       # Scripts & dependencies
├─ tsconfig.json                      # TypeScript config (strict mode)
├─ vitest.config.mts                  # Vitest config
├─ TEST_REPORT.md                     # Test report
└── LICENSE                           # Unlicense (public domain)
```

## License & Author

This project was created by Lowe Smed during the course Introduction to software quality (1DV610) as part of the program Web Development Programme at Linneuniversitetet 2026 and is released into the public domain under the [**Unlicense**](https://unlicense.org). You are free to copy, modify, publish, and distribute this boilerplate code in any way you see fit without any restrictions.
