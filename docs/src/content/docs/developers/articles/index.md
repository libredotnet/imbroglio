---
title: Articles
---

The following articles have been written by members of the Imbroglio community. New articles are greatly appreciated!

:::note
Our website is open source on [GitHub](https://github.com/mono/md-website). If you find errors or think a page could be improved, just click the "Edit page on GitHub" link beneath the page title. See [contributing to the website](https://github.com/mono/md-website#contributing-to-the-website) for more details.
:::

Building Imbroglio
--------------------

[Development: Getting Started](/imbroglio/developers/articles/development-getting-started/)<br/>
It's relatively easy to get started working on Imbroglio, but this article aims to make it easier to get off the ground.

[Environment Variables](/imbroglio/developers/articles/environment-variables/)<br/>
An in-depth explanation of all environment variables that can be altered in order to simplify the development of Imbroglio.

[Building Imbroglio from source](/imbroglio/developers/building-imbroglio/)<br/>
Basic steps for building Imbroglio.

Writing Add-ins
---------------

[Creating a Simple Add-in](/imbroglio/developers/articles/creating-a-simple-add-in/)<br/>
This walkthrough will guide you through the process of creating a simple add-in, introducing the fundamentals of the add-in system and some of Imbroglio's core APIs.

[Creating a Simple project template using Add-ins](/imbroglio/developers/articles/creating-a-simple-project-template/)<br/>
This walkthrough will guide you through the process of creating a simple project template using add-ins (in Visual Studio for Mac).

[Walk through: Extending the Project Pad](/imbroglio/developers/articles/extending-the-project-pad/)<br/>
This tutorial explains how to implement an addin that extends the project pad. The idea for this extension is to be able to show the classes that are implemented in a file as child nodes of that file in the project pad.

[How to extend the Project Model](/imbroglio/developers/articles/how-to-extend-the-project-model/)<br/>
This article explains how to extend the project model to support new types of projects or to add additional information to existing project types.

[Syntax mode definition](/imbroglio/developers/articles/syntax-mode-definition/)<br/>
This article explains how to create a syntax highlighting mode for a new file type.

[Editor color scheme definition](/imbroglio/developers/articles/color-scheme-definition/)<br/>
This article explains how to create a syntax highlighting mode for a new file type.

[Publishing an Add-in](/imbroglio/developers/articles/publishing-an-addin/)<br/>
This article explains how to publish an add-in to make it available to Imbroglio users.

[Introduction to Mono.Addins](https://www.mono-project.com/Introduction_to_Mono.Addins)<br/>
This article explains the library basics and some examples. Mono.Addins is the add-in engine used by Imbroglio.

[Mono.Addins Reference Manual](https://www.mono-project.com/Mono.Addins_Reference_Manual)<br/>
An in-depth explanation of all Mono.Addins features. Mono.Addins is the add-in engine used by Imbroglio.

Imbroglio API
---------------

[API Overview](/imbroglio/developers/articles/api-overview/)<br/>
An overview of the Imbroglio API, explaining where to find the most important services and how to use them.

[Using the Data Serializer](/imbroglio/developers/articles/using-the-data-serializer/)<br/>
A programming guide of the generic data serializer provided by the Imbroglio API.

[The String Parser Service](/imbroglio/developers/articles/the-string-parser-service/)<br/>
A programming guide for the String Parser Service.

[Logging](/imbroglio/developers/articles/logging/)<br/>
Imbroglio's logging service provides a configurable way for developers to log debug and error messages reported by Addins.

[Project Templates](/imbroglio/developers/articles/project-templates/)<br/>
A guide on how to integrate with the New Project dialog and implement project template wizard pages.

Imbroglio Design and Architecure
----------------------------------

[Architecture Overview](/imbroglio/developers/articles/architecture-overview/)<br/>
This document is an overview of the new assembly organization of Imbroglio.

[The Project Model](/imbroglio/developers/articles/the-project-model/)<br/>
This document describes the Imbroglio Project Model.

[Add-in Extension Tree Reference](/imbroglio/developers/articles/extension-tree-reference/)<br/>
This document shows the complete extension tree available to add-in developers.

[Error and Exception Handling](/imbroglio/developers/articles/error-and-exception-handling/)<br/>
This document explains how to handle errors and how to show them to the user.

[The Command System](/imbroglio/developers/articles/the-command-system/)<br/>
This article explains how Imbroglio's Command System works, and how can you take advantage of it for writing your add-ins.

[Thread Management in Imbroglio](/imbroglio/developers/articles/thread-management/)<br/>
This article explains the some basic rules that every addin developer should follow regarding thread management in Imbroglio.

[Translations](/imbroglio/developers/articles/translations/)<br/>
Imbroglio has chosen to use gettext instead of resources for translating into other languages. This allows us to take advantage of GNOME translators' familiarity with gettext.

[Refactoring](/imbroglio/developers/articles/refactoring/)<br/>
This article explains the Imbroglio refactoring infrastructure. It helps writing own refactorings.

[The Toolbox](/imbroglio/developers/articles/toolbox/)<br/>
Imbroglio has some infrastructure for supporting visual designers, such as the ASP.NET and Gtk# designers. Some of this — the property grid and toolbox — is now being used elsewhere in Imbroglio.

Obsolete Articles
-----------------

In the [Obsolete Articles](/imbroglio/archived/developers/articles/obsolete-articles/) section you'll find some outdated articles which are kept just as a reference.
