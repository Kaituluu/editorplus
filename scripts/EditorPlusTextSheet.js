export class TestTextPageSheet
  extends foundry.applications.sheets.journal.JournalEntryPageProseMirrorSheet {

  static DEFAULT_OPTIONS = {
    window: {
      icon: "fa-solid fa-pen"
    }
  };

 static EDIT_PARTS = super.EDIT_PARTS;

  static VIEW_PARTS = {
    content: {
      root: true,
      template: "templates/journal/pages/text/view.hbs"
    }
  };
    async _prepareContentContext(context, options) {
  await super._prepareContentContext(context, options);
  //console.log("Prepared context:", context);
}

  _onConfigurePlugins(event) {
  super._onConfigurePlugins?.(event);

  const detail = event.detail;
  if (!detail?.keyMaps) return;

  detail.keyMaps.props.handleKeyDown = (view, ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === "e") {
      const { state, dispatch } = view;
      const { from, to } = state.selection;

      dispatch(state.tr.insertText("⚡ EditorPlus Injected\n", from, to));
      return true;
    }

    return false;
  };
}


  
}
