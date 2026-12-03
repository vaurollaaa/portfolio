// Edit your projects and skills here.
// Project cards in content/projects.html open these details when clicked (data-project="key").
// Jars in content/skills.html use the keys of SKILLS (data-k="key").

export const PROJECTS = {
    app:{e:'Recipe No. 01 · Mobile',t:'Bake Along: Recipe & Timer App',i:'SAMPLE CONTENT. An Android app for home bakers: save recipes, scale ingredients, and run several timers at once without losing track.',
      s:[['The ingredients',['Kotlin, Jetpack Compose, Room, Coroutines.','MVVM architecture with a clean separation of UI and data.','Material 3 design with a custom warm theme.']],['The highlights',['Ingredient scaling by servings.','Multiple simultaneous timers with notifications.','Offline-first storage.']],['The learning',['Replace this with what you built, what was hard, and what you would improve.']]]},
    web:{e:'Recipe No. 02 · Frontend',t:'Campus Event Hub',i:'SAMPLE CONTENT. A responsive web app that helps students find and save campus events.',
      s:[['The ingredients',['JavaScript, React, Tailwind CSS.','Reusable, accessible components.','Mobile-first responsive layout.']],['The highlights',['Filter and search by category and date.','Saved events and reminders.','Smooth animated transitions.']],['The learning',['Replace this with your real role, tools and results.']]]},
    api:{e:'Recipe No. 03 · Software engineering',t:'Pantry API & Dashboard',i:'SAMPLE CONTENT. A small full-stack inventory tracker that shows a clean engineering workflow.',
      s:[['The ingredients',['REST API, SQL database, simple dashboard UI.','Git branching with pull requests.','Basic tests and API documentation.']],['The learning',['Replace this with your real project details and repo link.']]]}
  };

export const SKILLS = {
    data:['Frontend','Building responsive, accessible interfaces with clean structure, thoughtful spacing and small, delightful animations.',['HTML & CSS','JavaScript','React','Tailwind CSS','Responsive design']],
    ml:['Mobile','Creating native Android screens and flows with modern, declarative UI and solid app architecture.',['Kotlin','Jetpack Compose','Android Studio','Material Design','MVVM']],
    code:['Engineering','The everyday practices behind reliable software: version control, APIs, databases and writing code others can read.',['Git & GitHub','REST APIs','SQL','Python','Debugging & testing']],
    people:['People skills','Presenting ideas, speaking to different audiences, creating content, coordinating activities, and collaborating in campus and project settings.',['Presentation','Public speaking','Content creation','Project coordination','Collaboration']]
  };
