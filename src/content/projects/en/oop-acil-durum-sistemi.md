---
title: "Emergency Response System (OOP Project)"
summary: "A terminal-based, object-oriented Python project managing ambulance, police and fire units, cases and records — Hitit University OOP course."
date: 2025-12-24
tags: ["Python", "OOP", "Abstract Classes", "Inheritance", "File Persistence"]
cover: ../oop-acil-durum-sistemi.svg
coverAlt: "Emergency system illustration: a siren in the centre surrounded by ambulance, police and fire icons"
repoUrl: "https://github.com/theyusufdev/oop_project"
---

## About the project

The **emergency response module** (Module 3) of a modular project developed as a team for the Hitit University Computer Engineering **Object-Oriented Programming** course. The system manages emergency units, cases, person records and structures such as hospitals, police stations and fire stations, and saves every operation to text files.

> **Note:** The application has no graphical interface; it runs **only in the terminal (command line)**. All operations are done through numbered menus and values entered from the keyboard.

## Object-oriented design

- **Abstract base classes (ABC):** `EmergencyUnit`, `Human`, `Structure`
- **Inheritance and polymorphism:** `AmbulanceUnit`, `PoliceUnit`, `FireFightingUnit`; `Criminal`, `Victim`; `Hospital`, `PoliceStation`, `FireStation` — each implements the shared interface (location update, siren, status report, refuelling…) with its own rules
- **Encapsulation:** all fields are managed through `@property` getters/setters
- **Layered structure:** business logic in services (`EmergencyService`, `HumanService`, `StructureService`), persistence in `EmergencyRepository`, terminal menus in `demo.py`

## How does it work?

1. **Creating a case:** The user enters the incident type (e.g. *Fire*, *Heart Attack*, *Theft*), a severity level from 1 to 10 and an incident location from 0 to 100. Cases with a severity above 8 are marked as **critical**.
2. **Determining the unit type:** The incident type is mapped to the required unit type — for example *Fire*, *Chemical Leak* and *Flood* → Fire Brigade; *Heart Attack*, *Poisoning* and *Childbirth* → Ambulance; *Theft* and *Hostage Crisis* → Police.
3. **Finding the nearest unit:** Among the available units of the same type, the one closest to the incident location is selected by distance.
4. **Dispatch:** The selected unit goes on duty, is marked as busy, turns on its siren and its fuel drops; an intervention plan is then created for the case.
5. **Recording:** The case, unit status and event history are written to text files; these records are read back when the program is reopened.

## Terminal menus

The program is started with `python main.py`, and **[3] Smart Emergency Management System** is selected from the main menu. The "Emergency Command Centre" menu consists of six sections:

| Menu | Contents |
|---|---|
| **1. Emergency Management** | Creating a new case, finding the nearest unit |
| **2. Person Record Management** | Citizen, criminal and victim records; search by national ID; critical victims; updating criminal status; record statistics |
| **3. Structure and Capacity Management** | Listing structures, capacity statistics and management, nearest hospital/police station/fire station |
| **4. Fleet and Vehicle Management** | Listing vehicles, status management, refuelling, adding/removing vehicles, reporting a vehicle accident |
| **5. System Reports and Statistics** | System-wide reports |
| **6. Log and Record Management** | Managing the event history and record files |

Entered values are validated (e.g. national ID number 11 digits, severity 1–10, location 0–100); on invalid input the user is warned and the program continues without closing.

## File-based persistence

Plain text files are used instead of a database:

| File | Contents |
|---|---|
| `case_log.txt` | Created cases |
| `units_log.txt` | Current status of units |
| `criminal_registry.txt` | Criminal records |
| `victim_registry.txt` | Victim records |
| `structure_registry.txt` | Hospital, police station and fire station records |
| `event_history_log.txt` | Event history |

## Features

- Creating cases, selecting units by case type and **finding the nearest unit**
- Creating intervention plans and managing units on/off duty
- Citizen, criminal and victim records; search by national ID, critical victim list
- Structure capacity management and the nearest hospital/police station/fire station
- Vehicle fleet management: fuel, status, adding/removing, accident reporting
- Saving cases, units and event history to text files
- Menu-based terminal interface and input validation
