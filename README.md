# Victor Santana's Portfolio Website

**Live Site:** [https://vrsp05.github.io/](https://vrsp05.github.io/)

A modern, responsive portfolio website showcasing who I am, what I enjoy building, and my journey as a Computer Engineering student at Brigham Young University–Idaho.

## Overview

This portfolio website serves as a personal space to share my projects, interests, and academic journey. Designed with a NASA-inspired aesthetic, it reflects my passion for aerospace, embedded systems, robotics, and continuous learning.

## Features

### Interactive Elements
- **Rotating Background System**: 8 NASA, aerospace, and electronics background images that pick a random starting image on each visit and rotate automatically
- **Biography Accordion**: Expandable sections for easy reading (My Mission, Leadership & Experience, Technical Skills & Projects, Personal Vision)
- **Project Filters & Auto-Sorting**: Filter buttons to browse **All (11)**, **Embedded & Hardware (7)**, or **Software & Web (4)** projects, automatically sorted with active projects first and newest to oldest
- **Built-In Document Viewer**: View and flip through multi-page PDF documents right on the page without leaving the site
- **Responsive Navigation**: Clean dropdown menus with a mobile-friendly hamburger menu
- **Smooth Animations**: CSS transitions and hover effects throughout

### Responsive Design
- **Mobile-First Approach**: Optimized for phones, tablets, and desktop screens
- **Touch-Friendly**: Properly sized buttons and touch targets
- **Collapsible Navigation**: Hamburger menu for mobile devices
- **Flexible Layouts**: Grid and flexbox layouts that adapt cleanly to different screens

### NASA-Inspired Design
- **Space & Hardware Theme**: Background imagery featuring Earth from orbit, the ISS, space shuttles, NASA Mission Control, Mars rovers, and circuit hardware
- **Professional Color Scheme**: Black header and footer with clean white content cards
- **Clean Typography**: Modern, easy-to-read fonts
- **Subtle Overlays**: Ensures text stays crisp and readable over background images

## Content Sections

### About Me
- **Interactive Biography**: Four expandable sections telling my story, leadership experience, technical interests, and long-term goals
- **Professional Photo**: Centered profile picture
- **Contact Information**: Direct access to my email and social profiles
- **Social Media Links**: LinkedIn, GitHub, and Handshake profiles

### Projects
A curated collection of **11 public projects** across two categories, complete with origin tags (*Personal*, *Coursework*, *Workshop*, *Hackathon*, *Client*) and direct links to each GitHub repository or live site:

#### Embedded & Hardware (7)
- **Vector Rover Command Center**: ESP32-CAM rover with custom 3D-printed mounts and a live wireless control dashboard
- **MiniSentinel.io & Self-Hosted Linux Server**: ESP32-CAM monitoring network with offline SD card buffering and a home Linux server
- **TinacoSmart: Ultrasonic Water Level Monitor**: Non-contact ultrasonic water tank monitor with an LCD readout and LED status indicators
- **Ultrasonic Distance Sensor Calibration & Error Modeling**: Arduino Nano sensor calibration and filtering project to improve distance accuracy
- **Custom ESP32 Game Controllers & Voxel Campus Simulator (BYUI iHack 2026)**: Two 3D-printed wireless ESP32 handheld controllers built during a 24-hour hackathon
- **BYU STEM Camp RC Car (ESP32-CAM Robotics Workshop)**: Wi-Fi RC car platform and step-by-step assembly guide built for student robotics workshops
- **Microcontroller-Based Battery Voltage Meter (STM32)**: STM32 Nucleo battery tester displaying voltage and charge percentage on an LCD screen

#### Software & Web (4)
- **Commercial Medical Supply Catalog Platforms**: Bilingual online product catalogs (*Preppers Supplies* and *Suministros Médicos de Confianza*) connected to Google Sheets
- **AI Job Coach**: Team-built web app using the Gemini API and Supabase to help users practice interviews and improve resumes
- **C# Food Storage Management System**: Windows desktop app for tracking household food inventory, expiration dates, and email reminders
- **Jason James Medicine Portfolio**: Clean, mobile-friendly portfolio website highlighting global charitable medical work

### Documents
- **Resume**: Latest resume with an interactive preview and one-click download
- **Cover Letter**: General cover letter with preview and download options
- **Unofficial Transcript**: Multi-page academic record from BYU–Idaho with page controls
- **Curriculum Vitae**: Comprehensive academic CV (coming soon)

### Books
- **Reading List**: Five books that shaped how I think, study, and grow (*How Not to Die*, *Who Moved My Cheese?*, *12 Rules for Life*, *A Street Cat Named Bob*, and *Make It Stick*)
- **Visual Display**: Uniform book cover cards with personal takeaways
- **External Links**: Direct links to check out each book

## Technical Implementation

### How I Built It
- **HTML5**: Semantic structure for clean organization and accessibility
- **CSS3**: Custom styling using Flexbox, Grid, and smooth transitions
- **Vanilla JavaScript**: Handles background rotation, project filtering, automatic date sorting, and interactive menus without heavy frameworks
- **PDF.js & Font Awesome**: Renders PDF documents natively in the browser and provides clean icons
- **Google Apps Script & GitHub Actions**: Logs anonymous visit summaries (sections visited, time on site, document downloads, and project clicks) to a private Google Sheet for daily email updates, using GitHub Actions to keep the webhook URL out of the public repository

## Purpose & Goals

This website serves multiple purposes:

1. **Personal Showcase**: Share who I am, what I enjoy building, and my hands-on engineering projects
2. **Easy Access**: Give recruiters, mentors, and visitors a simple place to view my resume, transcript, and code
3. **Personal Branding**: Reflect my passion for aerospace, robotics, and continuous improvement
4. **Contact Hub**: Keep all my professional links and contact details in one spot

## Future Enhancements

- **AI FPGA Vision Project**: Add my FPGA vision project once the repository and documentation are ready
- **Curriculum Vitae**: Add a complete academic CV document
- **Project Documentation**: Continue expanding schematics, photos, and build notes inside each GitHub repository

## Contact Information

- **Email**: Available through the contact section and in the page footer
- **LinkedIn**: Professional networking and career updates
- **GitHub**: Source code and project repositories
- **Handshake**: University career services platform

## Design Philosophy

The website reflects my personality and engineering mindset through:
- **Clean, Professional Layout**: Organized and easy to navigate
- **Space & Hardware Imagery**: Celebrates my interest in aerospace and hands-on electronics
- **User-Centered Design**: Simple navigation, readable cards, and full mobile support
- **Lightweight Performance**: Fast loading with compressed images and vanilla code