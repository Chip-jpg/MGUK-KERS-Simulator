import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { mergeStatic } from '../../src/render/mergeStatic';
import type { MaterialKit } from '../../src/render/materials';

const kit = { binding: () => undefined, assign() {}, forget() {} } as unknown as MaterialKit;

describe('mergeStatic', () => {
  it('bakes static meshes per material and leaves the kept handles alone', () => {
    const root = new THREE.Group();
    const material = new THREE.MeshBasicMaterial();
    const mesh = (): THREE.Mesh => new THREE.Mesh(new THREE.BoxGeometry(), material);
    const fixed = [mesh(), mesh(), mesh()];
    const cover = new THREE.Group();
    const cut = mesh();
    cover.add(cut);
    root.add(...fixed, cover);
    const result = mergeStatic(root, { kit, track: (g) => g, keep: [cover] });
    expect(result).toEqual({ before: 4, after: 2 });
    let meshes = 0;
    root.traverse((n) => {
      if ((n as THREE.Mesh).isMesh) meshes++;
    });
    expect(meshes).toBe(2);
    expect(cover.parent).toBe(root);
    expect(cut.parent).toBe(cover);
    for (const m of fixed) expect(m.parent).toBeNull();
  });
});
