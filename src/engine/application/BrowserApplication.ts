//
// BrowserApplication.ts
//

import TimeProvider from "../core/time/TimeProvider.ts";
import EventRegistrationTracker from "../core/event/EventRegistrationTracker.ts";
import Disposable from "../core/reflection/decorators/Disposable.ts";
import ElectronIPC from "../platform/electron/ElectronIPC.ts";
import BrowserWindow from "../platform/browser/BrowserWindow.ts";
import BrowserDocument from "../platform/browser/BrowserDocument.ts";
import BrowserStackTrace from "../platform/browser/BrowserStackTrace.ts";
import IPCErrorChannel from "./IPCErrorChannel.ts";
import CustomStackTraceFormatter from "./CustomStackTraceFormatter.ts";
import Application from "./Application.ts";

@Disposable()
export default abstract class BrowserApplication extends Application implements Disposable.Target {

	public static override getContentsTemplate(): string {
		return `
			<!DOCTYPE html>
			<html style="box-sizing: content-box; width: 100%; height: 100%; margin: 0px; user-select: none; cursor: default;">
				<head>
					<meta charset="UTF-8"></meta>
					<script src="{{entryPointPath}}"></script>
				</head>
				<body style="box-sizing: content-box; display: flex; width: 100%; height: 100%; margin: 0px; justify-content: center; align-items: center; flex-flow: column;">
				</body>
			</html>
		`;
	}

	private static readonly STACK_TRACE_FORMATTER: CustomStackTraceFormatter = new CustomStackTraceFormatter(true, false, true);

	protected readonly ipcErrorChannel: IPCErrorChannel;
	protected readonly browserWindow: BrowserWindow;
	protected readonly browserWindowEvents: EventRegistrationTracker<WindowEventMap>;
	protected readonly browserDocument: BrowserDocument;
	private windowIsReady: boolean;
	private windowHasErrors: boolean;

	public constructor() {
		super();

		this.ipcErrorChannel = new IPCErrorChannel(ElectronIPC.FROM_GLOBAL_REFERENCE());
		this.browserWindow = BrowserWindow.FROM_GLOBAL_REFERENCE();
		this.browserWindowEvents = new EventRegistrationTracker<WindowEventMap>(this.browserWindow);
		this.browserDocument = BrowserDocument.FROM_GLOBAL_REFERENCE();
		this.windowIsReady = false;
		this.windowHasErrors = false;
		this.registerWindowEventListeners();
	}

	public override isReady(): boolean {
		return this.windowIsReady;
	}

	public override getClientWidth(): number {
		return Math.floor(this.browserWindow.getInnerWidth());
	}

	public override getClientHeight(): number {
		return Math.floor(this.browserWindow.getInnerHeight());
	}

	public override hasErrors(): boolean {
		return this.windowHasErrors;
	}

	public getDocument(): BrowserDocument {
		return this.browserDocument;
	}

	public getDocumentBody(): HTMLElement {
		return this.browserDocument.getBody();
	}

	public getTimeProvider(): TimeProvider {
		return this.browserWindow.getPerformance();
	}

	public dispose(): void {
		this.browserWindowEvents.removeAll();
	}

	protected onLoadListener(): void {
		this.windowIsReady = true;
		this.onReady();
	}

	protected onResizeListener(): void {
		const width: number = this.getClientWidth();
		const height: number = this.getClientHeight();

		this.onClientResize(width, height);
	}

	protected onErrorListener(event: ErrorEvent): void {
		this.windowHasErrors = true;
		this.ipcErrorChannel.sendError(event.error);
		this.onError(event.error);
	}

	private registerWindowEventListeners(): void {
		this.browserWindowEvents.add("load", this.onLoadListener.bind(this));
		this.browserWindowEvents.add("resize", this.onResizeListener.bind(this));
		this.browserWindowEvents.add("error", this.onErrorListener.bind(this));
	}


	static {
		BrowserStackTrace.setPrepareFunction((error: Error, callSiteList: NodeJS.CallSite[]) => {
			return BrowserApplication.STACK_TRACE_FORMATTER.format(error, callSiteList);
		});
	}

}
