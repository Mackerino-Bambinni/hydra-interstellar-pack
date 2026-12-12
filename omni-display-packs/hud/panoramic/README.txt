HUD pack format v1 (1.4alpha9)

Location: <game folder>/omni-display-packs/hud/default/.
Press F8 → HUD packs → Open HUD folder. After editing hud.json, click Reload.
Copy the default folder and rename it to make another HUD; pick it with Previous/Next.
Only affects this computer and needs no server admin rights. Server limits and the cockpit HUD master switch still apply.

manifest.json is author info only for now and is not used for drawing; the screen shows the folder name.
hud.json is JSON: no comments, no trailing commas. formatVersion is always 1.
builtin:true keeps the original live instruments; false hides them and shows only elements.
The example is exported automatically the first time; your files are never overwritten after that.

Optional components: decoration, reticle, heading, speed, altitude, status, pitch, horizon.
Fields: visible (default true), x/y (default 0, angle offset), scale (default 1), opacity (0-1), weight (line width multiplier), color (#RRGGBB).
reticle/heading/speed/altitude/status/decoration use local layout coordinates; changing them does not change the instrument data.
horizon/pitch are 360° world scales: best to change only visible, opacity, weight, color; their x/y/scale shift the scale angles, so scaling them is not recommended.

Coordinates are measured from the cockpit's calibrated forward direction, in degrees. Positive x is right, positive y is up. Keep main decorations within x ±45, y ±35. They are not screen pixels and do not stick to the reticle when the player turns their head.

Fields shared by all elements: color (default cyan), alpha (0-255, default 160).
line: x,y is the start, u,v the end; weight is the line width.
arc: x,y is the center, radius the angular radius, start/end the arc angles in the plane; weight is the line width.
text: text is capital letters, digits, spaces and -./; x,y,size are position and letter height; Chinese is not supported.
rect: x,y is the bottom-left corner, width,height the size; a translucent filled block.
polygon: points are the vertices of a convex polygon in outline order, 3-16 points; for arrows and slanted blocks. Keep shapes small.

Examples:
{"type":"rect","x":-34,"y":-12,"width":8,"height":24,"color":"#183D49","alpha":45}
{"type":"polygon","points":[[-1,-5],[0,-6.5],[1,-5]],"color":"#FFC17E","alpha":180}
{"type":"text","text":"OMNI","x":-4,"y":30,"size":2,"color":"#CEEAF4","alpha":200}

Limits: file 256KB, 512 elements, at most 12000 lines and 12000 filled triangles generated. Element coordinates must be within ±85°. A file error shows the element number and reason and falls back to the mod's built-in old look; the broken file is never deleted or rewritten.

Not available yet: PNG textures, scripts and data expressions. Speed, altitude and radar readouts are still drawn by the mod; data binding and more animation come later; 1.4alpha9 added built-in speed flow lines. The target lock box look is not changed by HUD packs.


1.4alpha9 layers
The new design is in the panoramic folder; the old default folder is kept and your edited files are not overwritten. Press F8 → HUD packs and pick panoramic with Previous/Next.

Each element can have a layer:
vehicle (default): turns with the vehicle; x/y are relative to the nose direction calibrated with K.
world: only moves with the cockpit center and keeps world directions; x=0 is north, 90 is east, y=0 is level.
motion: points along the actual direction of travel; x/y are relative to the velocity vector; hidden when standing still.
Old HUD files without a layer are treated as vehicle.

New: components.flow controls the speed flow lines, components.velocity the actual-direction-of-travel marker. visible:false or opacity:0 turns them off; for velocity, change only color, opacity and line width, since moving or scaling it makes the marker drift from the real data.
The flow lines are a speed-feel decoration relative to the vehicle, not real particles or airflow; their length and speed follow the speed reading. The cyan circle with small wings marks the actual direction of travel, the orange V marks the nose; the two can differ.
The radar lock box still follows its target on its own; this version has no target element, data expressions or player scripts. Inner and outer layers differ only in what they turn with, share the existing sphere radius and occlusion, and draw no extra world.
