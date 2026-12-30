import { useState } from "react";
import { errorMessage, fieldErrors } from "../lib/errors";

/** Runs a form's request: busy flag, one message, and a message per field. */
export default function useSubmit(send) {
  const [state, setState] = useState({ busy: false, error: null, fields: {} });

  const submit = async (event) => {
    event.preventDefault();
    if (state.busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState({ busy: true, error: null, fields: {} });
    try {
      await send(data);
      setState({ busy: false, error: null, fields: {} });
    } catch (error) {
      setState({ busy: false, error: errorMessage(error), fields: fieldErrors(error) });
    }
  };

  return { ...state, submit };
}
