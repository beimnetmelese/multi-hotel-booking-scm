# ADDIS ABABA SCIENCE AND TECHNOLOGY UNIVERSITY
## COLLEGE OF ENGINEERING
### SOFTWARE CONFIGURATION MANAGEMENT (SCM) TOOL IDENTIFICATION AND DEMONSTRATION
### GROUP 7

**Configuration Item ID:** `DOC-007` (Markdown companion to `DOC-006`: `docs/SCM Selected Tool.pdf`)  
**Version:** 1.0.0  

---

## Group Members

| NAME | ID |
|:---|:---|
| 1. BASLIEL MESFIN AMARE | ETS0200/15 |
| 2. BEAMLAK DEREJE MANDEFRO | ETS0204/15 |
| 3. BETELHEM WONDALE | ETS0261/15 |
| 4. BEIMNET MELESE KEBEDE | ETS0219/15 |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overview of Selected SCM Tools](#2-overview-of-selected-scm-tools)
3. [Software Configuration Management Activities](#3-software-configuration-management-activities)
4. [Complete SCM Tools and Activities Mapping](#4-complete-scm-tools-and-activities-mapping)
5. [Benefits and Limitations of Selected SCM Tools](#5-benefits-and-limitations-of-selected-scm-tools)
6. [Conclusion](#6-conclusion)

---

## 1. INTRODUCTION

Software Configuration Management (SCM) is a discipline used to identify, control, track, and audit changes made to software throughout its development lifecycle. It ensures that every version of a project item is properly managed, recorded, and recoverable.

SCM plays an important role in software development because multiple developers often work on the same project, making it necessary to manage changes systematically. Without proper configuration management, teams may experience lost work, conflicting changes, version inconsistencies, and difficulties maintaining software quality.

SCM tools help development teams manage software versions, control changes, support collaboration, and organize releases. They also provide traceability by recording who made a change, when it was made, and why it was introduced.

### 1.1 Objectives of Software Configuration Management

The main objectives of SCM include:

- Preventing the loss of important project files and development work.
- Managing different versions of software configuration items.
- Controlling and tracking changes throughout development.
- Supporting collaboration among team members.
- Maintaining records of changes and approvals.
- Ensuring that software releases are stable and properly identified.
- Verifying that software changes follow established requirements and procedures.

### 1.2 SCM Activities

Software Configuration Management consists of seven major activities:

1. Planning
2. Configuration Identification
3. Change Request Management
4. Change Control
5. Status Accounting
6. Configuration Auditing
7. Release Management

Each activity contributes to maintaining consistency, traceability, and control throughout the software development process.

---

## 2. OVERVIEW OF SELECTED SCM TOOLS

For this assignment, four tools were selected to demonstrate how different SCM activities can be managed effectively.

### 2.1 Git

Git is a distributed version control system that allows developers to track changes made to project files. It operates locally and maintains the complete project history on each developer's machine.

Git tracks files, commits, branches, and tags. Each commit receives a unique SHA hash identifier, making it possible to identify and recover specific versions of a project.

**Main functionalities:**

- Repository creation and management.
- Tracking source code and project files.
- Commit history management.
- Branch creation and merging.
- Version identification using tags.
- Excluding unnecessary files using `.gitignore`.

**Main SCM activities supported:** Configuration Identification and Configuration Auditing.

### 2.2 GitHub

GitHub is a cloud-based platform for hosting Git repositories and supporting collaboration among developers. It provides additional features that help teams review, manage, and control changes.

GitHub supports Pull Requests, code reviews, branch protection rules, issue tracking, repository insights, and release management.

**Main functionalities:**

- Hosting Git repositories.
- Pull Requests and code reviews.
- Branch protection rules.
- Issue tracking.
- Collaboration among developers.
- Repository activity and Insights.
- Release creation and management.

**Main SCM activities supported:** Change Control, Status Accounting, and Release Management.

### 2.3 Jira

Jira is a project and issue-tracking tool used to plan, organize, assign, and monitor development tasks. It helps teams manage their work through backlogs, sprint boards, workflows, and task assignments.

Jira provides visibility into project progress and allows team members to track tasks from creation to completion.

**Main functionalities:**

- Backlog and sprint planning.
- Task assignment.
- Project progress tracking.
- Customizable workflows.
- Issue types such as tasks, bugs, and stories.
- Milestone and release version tracking.
- Change request tracking.

**Main SCM activities supported:** Planning and Change Request Management.

### 2.4 GitHub Actions

GitHub Actions is a CI/CD automation platform integrated into GitHub. It allows development teams to automate tasks such as building, testing, and deploying software.

Workflows can be triggered automatically by events such as code pushes and Pull Requests. This helps ensure that changes are tested before being integrated or released.

**Main functionalities:**

- Automated software testing.
- Automated builds.
- Continuous Integration (CI).
- Continuous Deployment (CD).
- Workflow automation.
- Deployment management.
- Integration with GitHub repositories.

**Main SCM activities supported:** Configuration Auditing and Release Management.

### 2.5 Difference Between Git and GitHub

Git and GitHub are related but different tools.

Git is a distributed version control system that tracks changes to project files and manages different versions locally.

GitHub is an online platform that hosts Git repositories and provides collaboration features such as Pull Requests, code reviews, issue tracking, and release management.

GitHub Actions extends this environment by automating software development workflows.

Jenkins and GitLab were not selected because GitHub and GitHub Actions already cover the relevant repository collaboration and automation roles for this assignment.

---

## 3. SOFTWARE CONFIGURATION MANAGEMENT ACTIVITIES

### 3.1 Planning

**Selected Tool:** Jira

#### Purpose
Planning is the SCM activity responsible for organizing and managing configuration management work. It determines who is responsible for specific tasks, what activities need to be completed, and when they should be completed.

Jira was selected for this activity because it provides built-in sprint boards, customizable workflows, task assignment, and progress tracking.

#### Why Jira Was Selected
- It provides built-in sprint boards and workflows.
- It allows tasks to be assigned to individual team members.
- It tracks the progress and status of each task.
- It maintains task histories and provides better visibility than traditional spreadsheets.

#### Key Functionalities
- Backlog and sprint planning.
- Task assignment.
- Milestone and release version tracking.
- Customizable workflows.
- Issue types such as tasks, bugs, and stories.

#### Implementation Using Jira
Jira can be used to organize SCM activities through the following process:

1. **Create a Project:** Create a Jira project for managing the software configuration management activities.
2. **Add SCM Tasks:** Create tasks related to repository setup, branching rules, configuration identification, and release planning.
3. **Plan Sprint:** Organize tasks into sprints according to their priorities and deadlines.
4. **Assign Members:** Assign each task to the responsible team member.
5. **Track Progress:** Monitor task progress by moving cards through the workflow stages: To Do, In Progress, and Done.

Through these functionalities, Jira helps the team organize SCM work and monitor project progress.

---

### 3.2 Configuration Identification

**Selected Tool:** Git

#### Purpose
Configuration Identification is the SCM activity responsible for identifying configuration items (CIs) and assigning unique identities to their versions.

Configuration items may include source code, configuration files, technical documentation, test scripts, and other important project resources.

Git was selected because it provides version tracking, commit identification, branching, and tagging capabilities.

#### Why Git Was Selected
- Every commit receives a unique SHA hash identifier.
- It supports inexpensive branching and tagging.
- It is free and open-source.
- It is a distributed version control system.
- It maintains the complete project history.

#### Key Functionalities
- Repository creation using `git init`.
- Tracking source code and project files.
- Maintaining commit history.
- Creating branches for parallel development.
- Using tags to identify important versions and baselines.
- Using `.gitignore` to exclude files that should not be tracked.

#### Implementation Using Git
Configuration Identification can be performed using the following process:

1. **Select Configuration Items:** Identify the important project items, including source code, configuration files, documentation, and test scripts.
2. **Create Repository:** Initialize a Git repository to manage the selected configuration items.
3. **Organize Folders:** Arrange project files into a structured directory organization.
4. **Commit Files:** Add the selected files to Git and create commits to record their versions.
5. **Tag Baseline:** Create a tag to identify the first stable project state, for example, `v0.1`.

Git ensures that configuration items and their versions can be uniquely identified and recovered when needed.

---

### 3.3 Change Request Management

**Selected Tool:** Jira

#### Purpose
Change Request Management is the SCM activity responsible for submitting, documenting, evaluating, and tracking requests for changes to configuration items.

It ensures that proposed changes are properly recorded and evaluated before implementation.

Jira was selected because it provides issue-tracking capabilities, customizable workflows, task assignments, and a history of comments and decisions.

#### Why Jira Was Selected
- Each change request receives a separate ticket with a unique record.
- Workflows show the status of a request from submission to completion.
- Comments maintain a history of discussions and decisions.
- Requests can be prioritized according to their importance.
- Responsibilities can be assigned to individual team members.

#### Key Functionalities
- Creating change-request tickets.
- Assigning requests to team members.
- Tracking request status through workflows.
- Recording comments and update history.
- Prioritizing requests based on importance.

#### Implementation Using Jira
A change request can be managed through the following process:

1. **Submit Request:** Create a change-request ticket in Jira. For example, a request to add an online payment feature to the Multi-Hotel Booking System.
2. **Document Reason:** Record the reason for the requested change and explain why it is necessary.
3. **Evaluate Impact:** Evaluate the possible impact, cost, and risks associated with the proposed change.
4. **Assign Developer:** Assign the approved request to a responsible developer for implementation.
5. **Track to Completion:** Monitor the request through Jira workflows until the implementation is completed.

Jira provides a centralized record of proposed changes and makes it easier to track their progress.

---

### 3.4 Change Control

**Selected Tool:** GitHub

#### Purpose
Change Control is the SCM activity responsible for formally reviewing, evaluating, and approving changes before they are integrated into the main development line.

It ensures that changes are properly examined and authorized before becoming part of the main project.

GitHub was selected because its Pull Request mechanism, code reviews, required approvals, and branch protection rules support controlled integration.

#### Why GitHub Was Selected
- Pull Requests provide a formal mechanism for proposing changes.
- Branch protection rules enforce project policies.
- Code reviews allow team members to examine proposed changes.
- Approval history is maintained for traceability.
- Merge restrictions prevent unauthorized changes from entering the main branch.

#### Key Functionalities
- Pull Requests.
- Code reviews and review comments.
- Required approvals.
- Branch protection rules.
- Merge restrictions.
- Change history.

#### Implementation Using GitHub
Change Control can be implemented through the following process:

1. **Create Branch:** A developer creates a separate branch for the proposed modification.
2. **Make Changes:** The developer implements the required changes within the branch.
3. **Open Pull Request:** The developer creates a Pull Request to propose merging the changes into the main branch.
4. **Team Reviews:** Other team members examine the proposed changes and provide comments or suggestions.
5. **Approve:** At least one team member reviews and approves the Pull Request.
6. **Merge:** Once the required approval is obtained, the changes can be merged into the main branch.

The main branch can be protected by disabling direct pushes and requiring at least one approving review before merging.

This process ensures that changes are reviewed and approved before integration.

---

### 3.5 Status Accounting

**Selected Tools:** GitHub and Jira

#### Purpose
Status Accounting is the SCM activity responsible for recording and reporting the status of configuration items and changes throughout the development process.

It provides information about what has changed, who made the change, when it occurred, and the current status of the project.

GitHub and Jira were selected together because GitHub maintains repository activity and version information, while Jira provides task-level progress tracking.

#### Why These Tools Were Selected
- GitHub automatically records repository activity as development work happens.
- It provides a centralized location for viewing commits, Pull Requests, and issues.
- Jira provides additional task-level status information.
- Both tools improve visibility and traceability.

#### Key Functionalities
- Commit history.
- Pull Request and issue status.
- Branch lists and status.
- Contributors and repository Insights.
- Release history.
- Jira task and workflow status.

#### Implementation Using GitHub and Jira
Status Accounting can be performed by collecting information from the following areas:

1. **Commit Log:** Examine commits and differences to identify what has changed.
2. **Pull Request and Issue Status:** Review Pull Requests and issues to understand the progress of changes.
3. **Insights:** Use GitHub Insights to examine repository activity and contributor information.
4. **Release List:** Examine published releases to identify the current available software version.

The following questions can be answered using these tools:

- **What changed?** — Commit history and differences.
- **Who made the change and when?** — Commit author and date.
- **What is the current status?** — Pull Requests, issues, and Jira boards.
- **Which version is available?** — GitHub Releases.

Together, GitHub and Jira provide a clear record of project changes and development progress.

---

### 3.6 Configuration Auditing

**Selected Tools:** Git, GitHub, and GitHub Actions

#### Purpose
Configuration Auditing is the SCM activity responsible for verifying that configuration items and their changes comply with established requirements, approved changes, and identified baselines.

It ensures that the project is properly maintained and that changes have been implemented according to the established configuration management procedures.

Git, GitHub, and GitHub Actions were selected because they provide version history, approval records, and automated testing evidence.

#### Why These Tools Were Selected
- Git maintains the project history, which can be used for auditing.
- GitHub stores Pull Request and code review records.
- GitHub Actions provides automated build and test results.
- The combination makes it possible to verify whether approved changes were properly integrated.

#### Key Functionalities
- Using `git log` to examine commit history.
- Using `git diff` to compare different versions and baselines.
- Examining merged Pull Requests and approvals.
- Checking code review records.
- Reviewing automated test and build results.
- Confirming that approved changes were merged.

#### Implementation Using Git, GitHub, and GitHub Actions
Configuration Auditing can be performed through the following process:

1. **Compare Baselines:** Compare the current release tag with the previously established baseline to identify changes.
2. **Check Pull Request Records:** Examine merged Pull Requests and verify that changes have the required approvals.
3. **Check Test Results:** Review GitHub Actions build and test results to confirm that automated checks have passed.
4. **Report Findings:** Record the audit findings and identify any changes that do not comply with established requirements or procedures.

An important distinction is that configuration auditing is not the same as code review. Code review mainly examines the quality and correctness of proposed code changes, while configuration auditing verifies compliance with configuration requirements, approved changes, and established baselines.

---

### 3.7 Release Management

**Selected Tools:** GitHub and GitHub Actions

#### Purpose
Release Management is the SCM activity responsible for preparing, identifying, and delivering stable, versioned software releases.

It ensures that software versions are properly identified, tested, documented, and made available for delivery.

GitHub and GitHub Actions were selected because GitHub provides version tags and release management features, while GitHub Actions automates building, testing, and deployment.

#### Why These Tools Were Selected
- Git tags and GitHub Releases provide clear version identification.
- GitHub Actions automates software builds and testing.
- Release notes document changes included in each version.
- Deployment workflows help automate software delivery.

#### Key Functionalities
- Version tags such as `v1.0.0`.
- GitHub Releases.
- Release notes.
- Automated software builds.
- Automated testing.
- Deployment workflows.

#### Implementation Using GitHub and GitHub Actions
Release Management can be performed through the following process:

1. **Freeze Code:** Identify a stable version of the project and stop introducing unverified changes into the release candidate.
2. **Run Tests:** Use GitHub Actions to automatically build and test the software.
3. **Tag Version:** Create a version tag, such as `v1.0.0`, to identify the stable release.
4. **Publish Release:** Create a GitHub Release and include release notes describing the changes and improvements.
5. **Deploy:** Deploy the software after the required build and test checks have passed.

This process helps ensure that software releases are identifiable, tested, and properly documented.

---

## 4. COMPLETE SCM TOOLS AND ACTIVITIES MAPPING

The following table summarizes the relationship between the seven SCM activities and the selected tools.

| SCM Activity | Selected Tool | Main Functionalities | Why It Is Used |
|:---|:---|:---|:---|
| **Planning** | Jira | Backlog, sprints, task assignment, workflows | Organizes and tracks SCM work. |
| **Configuration Identification** | Git | Repository, commits (SHA), branches, tags | Gives each configuration item and version a unique identity. |
| **Change Request Management** | Jira | Change-request tickets, assignment, status workflow, priority | Records, evaluates, and tracks requested changes. |
| **Change Control** | GitHub | Pull Requests, reviews, branch protection | Ensures only approved changes are merged. |
| **Status Accounting** | GitHub (+ Jira) | Commit history, PR/issue status, Insights | Shows what changed, who changed it, when, and its status. |
| **Configuration Auditing** | Git + GitHub + Actions | `git diff`/`log`, PR records, test results | Verifies compliance with requirements and baselines. |
| **Release Management** | GitHub + Actions | Tags, Releases, notes, build/deploy | Delivers identifiable and tested software versions. |

The mapping demonstrates that the four selected tools work together to support the complete Software Configuration Management process. Each tool has a specific responsibility, and their integration provides better project organization, change control, and traceability.

---

## 5. BENEFITS AND LIMITATIONS OF SELECTED SCM TOOLS

### 5.1 Jira – Benefits and Limitations

#### Description
Jira is a project and issue-tracking tool used to organize development tasks, manage project workflows, and monitor progress. It supports SCM activities such as Planning and Change Request Management.

#### Benefits
1. **Task and Sprint Management:** Jira allows teams to organize tasks into backlogs and sprints, making project planning easier.
2. **Project Organization:** It provides structured workflows and task assignments that help teams manage their responsibilities.
3. **Team Collaboration:** Team members can communicate through comments, updates, and task discussions.
4. **Progress Tracking:** Jira provides visibility into task status and helps teams monitor project completion.

#### Limitations
1. **Learning Curve:** New users may need time to understand Jira's features and project management interface.
2. **Complex Workflow Configuration:** Creating and maintaining customized workflows can become complicated.
3. **Paid Advanced Features:** Some advanced functionalities require paid subscription plans.

---

### 5.2 Git – Benefits and Limitations

#### Description
Git is a distributed version control system that tracks changes to project files and maintains a complete history of software development. It supports Configuration Identification and Configuration Auditing.

#### Benefits
1. **Version Control:** Git tracks changes and allows developers to access previous versions of project files.
2. **Offline Operation:** Developers can perform most version control operations locally without an internet connection.
3. **Branching and Merging:** It allows developers to work on different features independently and combine their changes.
4. **Complete Change History:** Git maintains commit records that help developers understand how a project has evolved.

#### Limitations
1. **Learning Curve:** Understanding Git commands, branching, merging, and conflict resolution can be difficult for beginners.
2. **Merge Conflicts:** Conflicts may occur when multiple developers modify the same parts of a file.
3. **Not a Complete Project Management Tool:** Git focuses on version control and does not provide all the project planning and task management features available in tools such as Jira.

---

### 5.3 GitHub – Benefits and Limitations

#### Description
GitHub is an online platform for hosting Git repositories and supporting collaboration among software developers. It provides features such as Pull Requests, code reviews, issue tracking, and release management.

#### Benefits
1. **Repository Hosting:** GitHub provides cloud-based hosting for Git repositories, allowing developers to access and share project code.
2. **Pull Requests and Code Reviews:** Developers can propose changes and allow other team members to review them before merging.
3. **Collaboration:** It provides features that allow multiple developers to work together on the same project.
4. **Issue and Release Tracking:** GitHub supports issue management and provides tools for organizing and publishing software releases.

#### Limitations
1. **Internet Dependency for Hosted Collaboration:** Accessing remote repositories and using online collaboration features generally requires an internet connection.
2. **Paid Advanced Features:** Some advanced features require paid plans.
3. **Repository Configuration Requires Care:** Branch protection rules, permissions, and repository settings must be configured properly to maintain effective change control.

---

### 5.4 GitHub Actions – Benefits and Limitations

#### Description
GitHub Actions is a CI/CD automation platform integrated into GitHub. It allows developers to automate software building, testing, and deployment through workflows triggered by repository events.

#### Benefits
1. **Automated Testing:** GitHub Actions can automatically execute tests whenever code is pushed or a Pull Request is created.
2. **Automated Builds:** It can build software automatically, reducing repetitive manual work.
3. **CI/CD Workflows:** It supports Continuous Integration and Continuous Deployment processes.
4. **GitHub Integration:** It is directly integrated with GitHub repositories, making workflow automation easier.

#### Limitations
1. **Complex Workflow Configuration:** Writing and maintaining workflow configuration files can be challenging.
2. **Usage Limits on Hosted Runners:** GitHub-hosted runners have usage limits depending on the subscription plan.
3. **Debugging Failed Workflows:** Identifying the cause of failed automated workflows can sometimes be difficult, especially when multiple steps are involved.

---

## 6. CONCLUSION

Software Configuration Management plays an essential role in ensuring that software development activities are organized, controlled, and traceable. It helps development teams manage different versions of software, control changes, maintain records, and deliver stable releases.

In this assignment, four SCM tools were selected: **Jira, Git, GitHub, and GitHub Actions**. These tools collectively support all seven major SCM activities.

Jira supports Planning and Change Request Management by organizing tasks and tracking requested changes. Git supports Configuration Identification and Configuration Auditing through version control, commit history, branches, and tags. GitHub supports Change Control, Status Accounting, and Release Management through Pull Requests, code reviews, repository records, and release features. GitHub Actions supports Configuration Auditing and Release Management by automating software builds, testing, and deployment.

The combination of these tools provides a more complete configuration management environment than relying on a single tool. Their integration improves project organization, collaboration, version control, change management, and software delivery.

Overall, the selected tools demonstrate how Software Configuration Management principles can be applied in practical software development projects to maintain consistency, accountability, and control throughout the software lifecycle.
