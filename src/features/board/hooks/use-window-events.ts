import { useRef, useLayoutEffect, useEffect } from "react";
import type { ViewModel } from "../view-model/view-model-type";

export function useWindowEvents(viewModel: ViewModel) {
  const viewModelRef = useRef(viewModel);
  useLayoutEffect(() => {
    viewModelRef.current = viewModel;
  }, [viewModel]);

  useEffect(() => {
    function onMouseUp(e: MouseEvent) {
      viewModelRef.current.window?.onMouseUp?.(e);
    }
    function onMouseMove(e: MouseEvent) {
      viewModelRef.current.window?.onMouseMove?.(e);
    }

    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [viewModelRef]);
}
