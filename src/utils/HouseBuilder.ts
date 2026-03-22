import * as THREE from 'three'

type HouseType = 'residence' | 'warehouse' | 'office'

class HouseBuilder {
  private houseType: HouseType
  private group: THREE.Group
  private static materialCache: Map<string, THREE.MeshStandardMaterial> = new Map()

  private static getMaterial(key: string, color: number, roughness: number = 0.8, metalness: number = 0.1): THREE.MeshStandardMaterial {
    if (!this.materialCache.has(key)) {
      const material = new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness
      })
      this.materialCache.set(key, material)
    }
    return this.materialCache.get(key)!
  }

  public static disposeAllMaterials(): void {
    this.materialCache.forEach(material => material.dispose())
    this.materialCache.clear()
  }

  constructor(houseType: HouseType) {
    this.houseType = houseType
    this.group = new THREE.Group()
  }

  build(showFurniture: boolean, showWalls: boolean): THREE.Group {
    if (showWalls) {
      this.buildWalls()
    }
    if (showFurniture) {
      this.buildFurniture()
    }
    return this.group
  }

  private buildWalls() {
    const wallMaterial = HouseBuilder.getMaterial('wall', 0xeeeeee, 0.9, 0.1)
    wallMaterial.side = THREE.DoubleSide

    const floorMaterial = HouseBuilder.getMaterial('floor', 0x8B4513, 0.8, 0.1)

    let width: number, depth: number, height: number

    switch (this.houseType) {
      case 'residence':
        width = 12
        depth = 10
        height = 4
        break
      case 'warehouse':
        width = 16
        depth = 12
        height = 6
        break
      case 'office':
        width = 14
        depth = 12
        height = 4
        break
    }

    const wallThickness = 0.3

    const floorGeometry = new THREE.BoxGeometry(width, 0.2, depth)
    const floor = new THREE.Mesh(floorGeometry, floorMaterial)
    floor.position.y = 0.1
    floor.receiveShadow = true
    floor.castShadow = true
    this.group.add(floor)

    const walls = [
      { pos: [0, height / 2, -depth / 2], size: [width, height, wallThickness] },
      { pos: [0, height / 2, depth / 2], size: [width, height, wallThickness] },
      { pos: [-width / 2, height / 2, 0], size: [wallThickness, height, depth] },
      { pos: [width / 2, height / 2, 0], size: [wallThickness, height, depth] },
    ]

    walls.forEach(({ pos, size }) => {
      const wallGeometry = new THREE.BoxGeometry(size[0], size[1], size[2])
      const wall = new THREE.Mesh(wallGeometry, wallMaterial)
      wall.position.set(pos[0], pos[1], pos[2])
      wall.castShadow = true
      wall.receiveShadow = true
      this.group.add(wall)
    })

    if (this.houseType === 'residence') {
      this.addResidencePartitions(width, depth, height, wallMaterial)
    } else if (this.houseType === 'office') {
      this.addOfficePartitions(width, depth, height, wallMaterial)
    }
  }

  private addResidencePartitions(width: number, depth: number, height: number, material: THREE.MeshStandardMaterial) {
    const wallThickness = 0.2
    const partitionHeight = height * 0.95

    const partitions = [
      { pos: [-width / 6, partitionHeight / 2, 0], size: [wallThickness, partitionHeight, depth * 0.6] },
      { pos: [width / 4, partitionHeight / 2, depth / 6], size: [width * 0.4, partitionHeight, wallThickness] },
    ]

    partitions.forEach(({ pos, size }) => {
      const geometry = new THREE.BoxGeometry(size[0], size[1], size[2])
      const wall = new THREE.Mesh(geometry, material)
      wall.position.set(pos[0], pos[1], pos[2])
      wall.castShadow = true
      wall.receiveShadow = true
      this.group.add(wall)
    })
  }

  private addOfficePartitions(width: number, depth: number, height: number, material: THREE.MeshStandardMaterial) {
    const wallThickness = 0.15
    const partitionHeight = height * 0.8

    for (let i = 1; i < 3; i++) {
      const geometry = new THREE.BoxGeometry(wallThickness, partitionHeight, depth * 0.85)
      const wall = new THREE.Mesh(geometry, material)
      wall.position.set(-width / 3 + i * width / 3, partitionHeight / 2, 0)
      wall.castShadow = true
      wall.receiveShadow = true
      this.group.add(wall)
    }
  }

  private buildFurniture() {
    switch (this.houseType) {
      case 'residence':
        this.buildResidenceFurniture()
        break
      case 'warehouse':
        this.buildWarehouseFurniture()
        break
      case 'office':
        this.buildOfficeFurniture()
        break
    }
  }

  private buildResidenceFurniture() {
    const sofaMaterial = HouseBuilder.getMaterial('sofa', 0x4a5568, 0.7)
    const tableMaterial = HouseBuilder.getMaterial('wood_table', 0x8B4513, 0.6)
    const bedMaterial = HouseBuilder.getMaterial('bed', 0x2d3748, 0.5)
    const cabinetMaterial = HouseBuilder.getMaterial('cabinet', 0x654321, 0.6)

    const sofaPositions = [
      { pos: [0, 0.4, -3], size: [3, 0.8, 1.2] },
      { pos: [-1.8, 0.4, -2], size: [0.8, 0.8, 1.5] },
    ]

    sofaPositions.forEach(({ pos, size }) => {
      const geometry = new THREE.BoxGeometry(size[0], size[1], size[2])
      const sofa = new THREE.Mesh(geometry, sofaMaterial)
      sofa.position.set(pos[0], pos[1], pos[2])
      sofa.castShadow = true
      sofa.receiveShadow = true
      this.group.add(sofa)
    })

    const coffeeTable = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.4, 0.8),
      tableMaterial
    )
    coffeeTable.position.set(0, 0.2, -1.5)
    coffeeTable.castShadow = true
    coffeeTable.receiveShadow = true
    this.group.add(coffeeTable)

    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.5, 3),
      bedMaterial
    )
    bed.position.set(-4, 0.25, 2)
    bed.castShadow = true
    bed.receiveShadow = true
    this.group.add(bed)

    const pillowMaterial = HouseBuilder.getMaterial('pillow', 0xffffff, 0.6)
    const pillow1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.2, 0.8),
      pillowMaterial
    )
    pillow1.position.set(-4.5, 0.6, 3.2)
    pillow1.castShadow = true
    this.group.add(pillow1)

    const pillow2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.2, 0.8),
      pillowMaterial
    )
    pillow2.position.set(-3.5, 0.6, 3.2)
    pillow2.castShadow = true
    this.group.add(pillow2)

    const cabinet = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 2, 0.6),
      cabinetMaterial
    )
    cabinet.position.set(-5, 1, -3)
    cabinet.castShadow = true
    cabinet.receiveShadow = true
    this.group.add(cabinet)

    const diningTable = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.8, 1.2),
      tableMaterial
    )
    diningTable.position.set(3, 0.4, 2)
    diningTable.castShadow = true
    diningTable.receiveShadow = true
    this.group.add(diningTable)

    const chairMaterial = HouseBuilder.getMaterial('chair_dark', 0x2d3748, 0.6)
    const chairPositions = [
      [3, 0.4, 3],
      [3, 0.4, 1],
      [4.2, 0.4, 2],
      [1.8, 0.4, 2],
    ]

    chairPositions.forEach(([x, y, z]) => {
      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.8, 0.5),
        chairMaterial
      )
      chair.position.set(x, y, z)
      chair.castShadow = true
      chair.receiveShadow = true
      this.group.add(chair)

      const backrest = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.6, 0.1),
        chairMaterial
      )
      backrest.position.set(x, y + 0.5, z - 0.25)
      backrest.castShadow = true
      this.group.add(backrest)
    })
  }

  private buildWarehouseFurniture() {
    const shelfMaterial = HouseBuilder.getMaterial('shelf', 0x4a5568, 0.8)
    const boxMaterial = HouseBuilder.getMaterial('box', 0x8B4513, 0.7)

    const shelfPositions = [
      { pos: [-5, 1.5, 0], size: [0.8, 3, 4] },
      { pos: [5, 1.5, 0], size: [0.8, 3, 4] },
      { pos: [0, 1.5, -4], size: [6, 3, 0.8] },
    ]

    shelfPositions.forEach(({ pos, size }) => {
      const shelf = new THREE.Mesh(
        new THREE.BoxGeometry(size[0], size[1], size[2]),
        shelfMaterial
      )
      shelf.position.set(pos[0], pos[1], pos[2])
      shelf.castShadow = true
      shelf.receiveShadow = true
      this.group.add(shelf)

      for (let i = 0; i < 3; i++) {
        const shelfBoard = new THREE.Mesh(
          new THREE.BoxGeometry(size[0] + 0.2, 0.1, size[2] + 0.2),
          shelfMaterial
        )
        shelfBoard.position.set(pos[0], i * 1 + 0.5, pos[2])
        shelfBoard.castShadow = true
        this.group.add(shelfBoard)
      }
    })

    const boxSizes = [
      { pos: [-5, 0.6, 1], size: [0.8, 1.2, 0.8] },
      { pos: [-5, 0.4, -0.5], size: [0.6, 0.8, 0.6] },
      { pos: [5, 0.5, 1.2], size: [0.7, 1, 0.7] },
      { pos: [5, 0.6, -1], size: [0.9, 1.2, 0.9] },
      { pos: [-2, 0.4, 2], size: [1, 0.8, 1.2] },
      { pos: [2, 0.5, 3], size: [0.8, 1, 0.8] },
    ]

    boxSizes.forEach(({ pos, size }) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(size[0], size[1], size[2]),
        boxMaterial
      )
      box.position.set(pos[0], pos[1], pos[2])
      box.castShadow = true
      box.receiveShadow = true
      this.group.add(box)
    })
  }

  private buildOfficeFurniture() {
    const deskMaterial = HouseBuilder.getMaterial('desk', 0x654321, 0.6)
    const chairMaterial = HouseBuilder.getMaterial('office_chair', 0x2d3748, 0.5)
    const computerMaterial = HouseBuilder.getMaterial('computer', 0x1a1a1a, 0.3)

    const deskPositions = [
      { x: -3.5, z: 0 },
      { x: 0, z: 0 },
      { x: 3.5, z: 0 },
    ]

    deskPositions.forEach(({ x, z }) => {
      const deskTop = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.1, 1.5),
        deskMaterial
      )
      deskTop.position.set(x, 0.75, z)
      deskTop.castShadow = true
      deskTop.receiveShadow = true
      this.group.add(deskTop)

      const legPositions = [
        [x - 1, 0.375, z - 0.6],
        [x + 1, 0.375, z - 0.6],
        [x - 1, 0.375, z + 0.6],
        [x + 1, 0.375, z + 0.6],
      ]

      legPositions.forEach(([lx, ly, lz]) => {
        const leg = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.75, 0.1),
          deskMaterial
        )
        leg.position.set(lx, ly, lz)
        leg.castShadow = true
        this.group.add(leg)
      })

      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.8, 0.6),
        chairMaterial
      )
      chair.position.set(x, 0.4, z - 1.2)
      chair.castShadow = true
      chair.receiveShadow = true
      this.group.add(chair)

      const backrest = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.7, 0.1),
        chairMaterial
      )
      backrest.position.set(x, 0.95, z - 1.5)
      backrest.castShadow = true
      this.group.add(backrest)

      const monitor = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.5, 0.05),
        computerMaterial
      )
      monitor.position.set(x, 1.1, z + 0.5)
      monitor.castShadow = true
      this.group.add(monitor)

      const monitorBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.1, 0.2),
        computerMaterial
      )
      monitorBase.position.set(x, 0.8, z + 0.5)
      monitorBase.castShadow = true
      this.group.add(monitorBase)
    })

    const meetingTable = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.8, 1.5),
      deskMaterial
    )
    meetingTable.position.set(0, 0.4, 4)
    meetingTable.castShadow = true
    meetingTable.receiveShadow = true
    this.group.add(meetingTable)

    const meetingChairPositions = [
      [0, 4 + 1.2],
      [0, 4 - 1.2],
      [-1.2, 4],
      [1.2, 4],
    ]

    meetingChairPositions.forEach(([mx, mz]) => {
      const mChair = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.8, 0.5),
        chairMaterial
      )
      mChair.position.set(mx, 0.4, mz)
      mChair.castShadow = true
      mChair.receiveShadow = true
      this.group.add(mChair)
    })
  }
}

export default HouseBuilder
