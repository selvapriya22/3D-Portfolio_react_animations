import { useEffect, useMemo, useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { skillsData } from '../../data/skillsData'
import { useSelectedSkill } from '../../hooks/useSelectedSkill'

const NODE_LAYOUT = {
  JavaScript: { position: [0.0, 0.35, 0.55], depthFactor: 1.2 },
  'React.js': { position: [-1.05, 0.55, 0.15], depthFactor: 0.95 },
  HTML: { position: [-1.85, 1.25, -0.35], depthFactor: 0.6 },
  CSS: { position: [-1.95, 0.05, -0.2], depthFactor: 0.7 },
  'Tailwind CSS': { position: [-1.25, -0.75, 0.25], depthFactor: 1.0 },
  'Material UI': { position: [-0.35, -0.95, -0.15], depthFactor: 0.75 },
  'Node.js': { position: [1.05, 0.45, 0.2], depthFactor: 0.95 },
  'Express.js': { position: [1.85, 0.95, -0.3], depthFactor: 0.6 },
  MongoDB: { position: [1.65, -0.35, 0.05], depthFactor: 0.85 },
  'JSON Server': { position: [0.75, -0.85, -0.4], depthFactor: 0.55 },
}
const CONNECTIONS = [
  ['JavaScript', 'React.js'],
  ['JavaScript', 'Node.js'],
  ['React.js', 'HTML'],
  ['React.js', 'CSS'],
  ['React.js', 'Tailwind CSS'],
  ['React.js', 'Material UI'],
  ['Node.js', 'Express.js'],
  ['Node.js', 'MongoDB'],
  ['Express.js', 'MongoDB'],
  ['React.js', 'JSON Server'],
]

function buildConstellationNodes() {
  const flatSkills = skillsData.flatMap((group) =>
    group.skills.map((skill) => ({
      name: skill.name,
      description: skill.description,
      category: group.category,
      color: group.color,
    })),
  )

  return flatSkills.map((skill, index) => {
    const layout = NODE_LAYOUT[skill.name] ?? {
      position: [(index % 3) - 1, Math.floor(index / 3) - 1, 0],
      depthFactor: 0.8,
    }
    return {
      ...skill,
      position: layout.position,
      depthFactor: layout.depthFactor,
    }
  })
}

function ConstellationLink({ fromPos, toPos, isHighlighted, anyFocused }) {
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...fromPos),
      new THREE.Vector3(...toPos),
    ])
    return geom
  }, [fromPos, toPos])

  useEffect(() => {
    return () => geometry.dispose()
  }, [geometry])

  const opacity = isHighlighted ? 0.85 : anyFocused ? 0.12 : 0.32

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color={isHighlighted ? '#22d3ee' : '#64748b'}
        transparent
        opacity={opacity}
      />
    </lineSegments>
  )
}

function HexSkillNode({
  node,
  isHovered,
  isSelected,
  isConnected,
  isActive,
  onHoverChange,
  onSelect,
  pointerSmooth,
  reducedMotion,
}) {
  const nodeRef = useRef(null)

  const { hexGeom, hexEdges } = useMemo(() => {
    const cyl = new THREE.CylinderGeometry(0.27, 0.27, 0.045, 6)
    cyl.rotateX(Math.PI / 2)
    const edges = new THREE.EdgesGeometry(cyl)
    return { hexGeom: cyl, hexEdges: edges }
  }, [])

  useEffect(() => {
    return () => {
      hexGeom.dispose()
      hexEdges.dispose()
    }
  }, [hexGeom, hexEdges])

  useFrame((_, delta) => {
    if (!nodeRef.current) return
    const safeDelta = Math.min(delta, 0.1)
    const damping = reducedMotion ? 1 : 1 - Math.exp(-8 * safeDelta)

    const parallaxX = reducedMotion ? 0 : pointerSmooth.current.x * 0.14 * node.depthFactor
    const parallaxY = reducedMotion ? 0 : pointerSmooth.current.y * 0.1 * node.depthFactor
    const liftZ = isHovered || isSelected ? 0.36 : isConnected ? 0.14 : 0
    const targetScale = isHovered || isSelected ? 1.18 : 1

    nodeRef.current.position.x = THREE.MathUtils.lerp(
      nodeRef.current.position.x,
      node.position[0] + parallaxX,
      damping,
    )
    nodeRef.current.position.y = THREE.MathUtils.lerp(
      nodeRef.current.position.y,
      node.position[1] + parallaxY,
      damping,
    )
    nodeRef.current.position.z = THREE.MathUtils.lerp(
      nodeRef.current.position.z,
      node.position[2] + liftZ,
      damping,
    )

    const nextScale = THREE.MathUtils.lerp(nodeRef.current.scale.x, targetScale, damping)
    nodeRef.current.scale.setScalar(nextScale)
  })

  const highlighted = isHovered || isSelected

  return (
    <group ref={nodeRef} position={node.position}>
      <mesh
        geometry={hexGeom}
        onPointerOver={(event) => {
          if (!isActive) return
          event.stopPropagation()
          onHoverChange(node.name)
        }}
        onPointerOut={(event) => {
          if (!isActive) return
          event.stopPropagation()
          onHoverChange(null)
        }}
        onClick={(event) => {
          if (!isActive) return
          event.stopPropagation()
          onSelect(node)
        }}
      >
        <meshStandardMaterial
          color={highlighted ? '#162044' : '#0f162e'}
          emissive={node.color}
          emissiveIntensity={highlighted ? 0.45 : isConnected ? 0.25 : 0.1}
          transparent
          opacity={highlighted ? 0.85 : 0.62}
          roughness={0.2}
          metalness={0.55}
        />
      </mesh>

      <lineSegments geometry={hexEdges}>
        <lineBasicMaterial
          color={node.color}
          transparent
          opacity={highlighted ? 1 : isConnected ? 0.8 : 0.55}
        />
      </lineSegments>

      <mesh position={[0, 0, 0.03]}>
        <circleGeometry args={[0.045, 16]} />
        <meshBasicMaterial color={node.color} />
      </mesh>

      <Text
        position={[0, -0.36, 0.04]}
        fontSize={0.14}
        color={highlighted ? '#ffffff' : '#cbd5e1'}
        anchorX="center"
        anchorY="top"
        outlineWidth={0.014}
        outlineColor="#0a0e1f"
      >
        {node.name}
      </Text>
    </group>
  )
}

function SkillOrbit({ isActive = false, reducedMotion = false }) {
  const pointerSmooth = useRef(new THREE.Vector2(0, 0))
  const [hoveredSkillName, setHoveredSkillName] = useState(null)
  const { selectedSkill, selectSkill } = useSelectedSkill()

  const nodes = useMemo(() => buildConstellationNodes(), [])
  const nodeMap = useMemo(
    () => new Map(nodes.map((node) => [node.name, node])),
    [nodes],
  )

  const focusedName = hoveredSkillName || selectedSkill?.name || null

  useEffect(() => {
    if (!isActive) {
      document.body.style.cursor = 'auto'
      return undefined
    }
    document.body.style.cursor = hoveredSkillName ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hoveredSkillName, isActive])

  useFrame((state, delta) => {
    if (!isActive) return
    const safeDelta = Math.min(delta, 0.1)
    const damping = reducedMotion ? 1 : 1 - Math.exp(-5 * safeDelta)

    if (!reducedMotion) {
      pointerSmooth.current.x = THREE.MathUtils.lerp(
        pointerSmooth.current.x,
        state.pointer.x,
        damping,
      )
      pointerSmooth.current.y = THREE.MathUtils.lerp(
        pointerSmooth.current.y,
        state.pointer.y,
        damping,
      )
    } else {
      pointerSmooth.current.set(0, 0)
    }
  })

  return (
    <group position={[1.45, 0.0, -0.3]} rotation={[0.1, -0.22, 0]} visible={isActive}>
      {CONNECTIONS.map(([fromName, toName]) => {
        const fromNode = nodeMap.get(fromName)
        const toNode = nodeMap.get(toName)
        if (!fromNode || !toNode) return null

        const isHighlighted =
          focusedName !== null && (fromName === focusedName || toName === focusedName)

        return (
          <ConstellationLink
            key={`${fromName}-${toName}`}
            fromPos={fromNode.position}
            toPos={toNode.position}
            isHighlighted={isHighlighted}
            anyFocused={focusedName !== null}
          />
        )
      })}

      {nodes.map((node) => {
        const isConnected =
          focusedName !== null &&
          CONNECTIONS.some(
            ([a, b]) => (a === focusedName && b === node.name) || (b === focusedName && a === node.name),
          )

        return (
          <HexSkillNode
            key={`${node.category}-${node.name}`}
            node={node}
            isActive={isActive}
            isHovered={hoveredSkillName === node.name}
            isSelected={
              selectedSkill?.name === node.name && selectedSkill?.category === node.category
            }
            isConnected={isConnected}
            onHoverChange={setHoveredSkillName}
            onSelect={selectSkill}
            pointerSmooth={pointerSmooth}
            reducedMotion={reducedMotion}
          />
        )
      })}
    </group>
  )
}

export default SkillOrbit
