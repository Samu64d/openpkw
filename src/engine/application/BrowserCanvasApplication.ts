//
// BrowserCanvasApplication.ts
//

import Nullable from "../core/common/Nullable.ts";
import Function from "../core/common/Function.ts";
import BiFunction from "../core/common/BiFunction.ts";
import Exception from "../core/exception/Exception.ts";
import BrowserApplication from "./BrowserApplication.ts";

abstract class BrowserCanvasApplication extends BrowserApplication {

	public static readonly FIXED_RESOLUTION: BiFunction<number, number, BrowserCanvasApplication.ResolutionAdapter> = (width: number, height: number): BrowserCanvasApplication.ResolutionAdapter => {
		return new BrowserCanvasApplication.FixedResolutionAdapter(width, height);
	};

	public static readonly ADAPTIVE_RESOLUTION: Function<number, BrowserCanvasApplication.ResolutionAdapter> = (scaleFactor: number): BrowserCanvasApplication.ResolutionAdapter => {
		return new BrowserCanvasApplication.AdaptiveResolutionAdapter(scaleFactor);
	};

	private static readonly DEFAULT_CANVAS_CONTEXT_ATTRIBUTES: WebGLContextAttributes = {
		alpha: false,
		depth: true,
		powerPreference: "high-performance"
	};

	private resolutionAdapter: BrowserCanvasApplication.ResolutionAdapter;
	private readonly antialiasing: boolean;
	private canvasElement: HTMLCanvasElement;
	private canvasContext: Nullable<WebGL2RenderingContext>;

	public constructor(resolutionAdapter: BrowserCanvasApplication.ResolutionAdapter, antialiasing: boolean = false) {
		super();

		this.resolutionAdapter = resolutionAdapter;
		this.antialiasing = antialiasing;
		this.canvasElement = this.browserDocument.createElement("canvas");
		this.canvasElement.style.width = "100%";
		this.canvasElement.style.height = "100%";
		this.canvasContext = null;
	}

	public getResolutionAdapter(): BrowserCanvasApplication.ResolutionAdapter {
		return this.resolutionAdapter;
	}

	public setResolutionAdapter(resolutionAdapter: BrowserCanvasApplication.ResolutionAdapter): void {
		this.resolutionAdapter = resolutionAdapter;
		this.updateCanvasSize();
	}

	public getAntialiasing(): boolean {
		return this.antialiasing;
	}

	public getCanvasWidth(): number {
		return this.canvasElement.width;
	}

	public setCanvasWidth(width: number): void {
		this.canvasElement.width = width;
	}

	public getCanvasHeight(): number {
		return this.canvasElement.height;
	}

	public setCanvasHeight(height: number): void {
		this.canvasElement.height = height;
	}

	public abstract onCanvasResize(width: number, height: number): void;

	public getRenderingContext(): Nullable<WebGL2RenderingContext> {
		return this.canvasContext;
	}

	public abstract onRenderingContextLost(): void;

	public abstract onRenderingContextRestored(): void;

	public override dispose(): void {
		super.dispose();

		this.browserDocument.removeNodeFromBody(this.canvasElement);
		this.canvasElement.remove();
	}

	protected override onLoadListener(): void {
		this.setupCanvas();
		super.onLoadListener();
	}

	protected override onResizeListener(): void {
		this.updateCanvasSize();
		super.onResizeListener();
	}

	private updateCanvasSize(): void {
		this.resolutionAdapter.adapt(this);

		const width: number = this.getCanvasWidth();
		const height: number = this.getCanvasHeight();

		this.onCanvasResize(width, height);
	}

	private setupCanvas(): void {
		this.browserDocument.appendNodeToBody(this.canvasElement);

		this.canvasElement.addEventListener("contextlost", this.onRenderingContextLost.bind(this));
		this.canvasElement.addEventListener("contextrestored", this.onRenderingContextRestored.bind(this));
		this.updateCanvasSize();

		const attributes: WebGLContextAttributes = {
			...BrowserCanvasApplication.DEFAULT_CANVAS_CONTEXT_ATTRIBUTES,
			antialias: this.antialiasing
		};

		this.canvasContext = this.canvasElement.getContext("webgl2", attributes);

		if (this.canvasContext == null) {
			throw new Exception("Cannot access canvas WEBGL2 rendering context");
		}
	}

}

namespace BrowserCanvasApplication {

	export interface ResolutionAdapter {

		adapt(browserCanvasApplication: BrowserCanvasApplication): void;

	}

	export class FixedResolutionAdapter implements ResolutionAdapter {

		private readonly width: number;
		private readonly height: number;

		public constructor(width: number, height: number) {
			this.width = width;
			this.height = height;
		}

		public adapt(browserCanvasApplication: BrowserCanvasApplication): void {
			browserCanvasApplication.setCanvasWidth(this.width);
			browserCanvasApplication.setCanvasHeight(this.height);
		}

	}

	export class AdaptiveResolutionAdapter implements ResolutionAdapter {

		private readonly scaleFactor: number;

		public constructor(scaleFactor: number = 1.0) {
			this.scaleFactor = scaleFactor;
		}

		public adapt(browserCanvasApplication: BrowserCanvasApplication): void {
			const width: number = Math.floor(browserCanvasApplication.getClientWidth() * this.scaleFactor);
			const height: number = Math.floor(browserCanvasApplication.getClientHeight() * this.scaleFactor);

			browserCanvasApplication.setCanvasWidth(width);
			browserCanvasApplication.setCanvasHeight(height);
		}

	}

}

export default BrowserCanvasApplication;
