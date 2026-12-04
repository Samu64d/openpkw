#version 300 es
precision highp float;

uniform ivec2 viewportSize;
uniform mat4 modelView;
uniform mat4 projection;
uniform float time;
uniform sampler2D samplerImage;

layout (location = 0) in vec3 position;
layout (location = 1) in vec2 uv;

centroid out float outDistance;
centroid out vec2 outUv;

void main() {
	mat4 _modelView = mat4(modelView);
	_modelView[0][0] = 1.0;
	_modelView[0][1]= 0.0;
	_modelView[0][2]= 0.0;
	_modelView[1][0]= 0.0;
	_modelView[1][1]= 1.0;
	_modelView[1][2]= 0.0;
	_modelView[2][0]= 0.0;
	_modelView[2][1]= 0.0;
	_modelView[2][2]= 1.0;

	vec4 modelViewPosition = _modelView * vec4(position, 1.0);

	gl_Position = projection * modelViewPosition;
	outDistance = -modelViewPosition.z;
	outUv = uv;
}
