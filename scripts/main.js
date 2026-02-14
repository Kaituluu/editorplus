import { TestTextPageSheet } from "./EditorPlusTextSheet.js";

Hooks.once("init", () => {
  //console.log("EditorPlus | Registering sheet");

  foundry.applications.apps.DocumentSheetConfig.registerSheet(
    JournalEntryPage,
    "editorplus",
    TestTextPageSheet,
    {
      types: ["text"],
      label: "EditorPlus Sheet",
      makeDefault: false
    }
  );
});
