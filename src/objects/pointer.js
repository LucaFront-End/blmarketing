import * as T from 'three'
// The stem meets the glove at its own world-space fingertip. The click is a
// rotation around that joint rather than a screen-space overlay.
export function makePointer(scene, tip) {
  let arrow
  const q = new T.Quaternion(),
    angles = new T.Euler()
  function build() {
    const root = new T.Group()
    const outline = new T.Shape()
    outline.moveTo(-0.72, 0.79)
    outline.lineTo(-0.12, 0.55)
    outline.lineTo(0.21, 0.4)
    outline.lineTo(-0.098, 0.284)
    outline.lineTo(0.116, 0.043)
    outline.lineTo(-0.039, -0.102)
    outline.lineTo(-0.264, 0.16)
    outline.lineTo(-0.392, -0.155)
    outline.closePath()
    const shell = new T.ExtrudeGeometry(outline, {
      depth: 0.117,
      bevelSize: 0.035,
      bevelThickness: 0.034,
      bevelSegments: 4,
    })
    const rim = new T.MeshStandardMaterial({ color: 0xff7626, roughness: 0.24, metalness: 0.18 })
    const face = new T.MeshStandardMaterial({ color: 0xff6021, roughness: 0.32, metalness: 0.072 })
    const body = new T.Mesh(shell, [face, rim])
    const border = new T.Mesh(shell, new T.MeshStandardMaterial({ color: 0xfff9ec, roughness: 0.38 }))
    border.scale.set(1.135, 1.135, 0.72)
    border.position.set(0.039, -0.048, -0.04)
    root.add(body, border)
    scene.add(root)
    return root
  }
  return (data) => {
    if (!data || data.weight <= 0.004) {
      if (arrow) arrow.visible = false
      return
    }
    if (!arrow) arrow = build()
    const { weight, tap, vertical, motion } = data
    arrow.visible = true
    tip.getWorldPosition(arrow.position)
    arrow.position.z += 0.06
    arrow.quaternion.copy(
      q.setFromEuler(
        angles.set(-0.21 - 0.37 * tap, 0.23 + 0.35 * motion, (vertical ? -0.23 : 0.164) - 0.29 * motion),
      ),
    )
    arrow.scale.setScalar(weight * (0.91 - 0.126 * tap))
  }
}
