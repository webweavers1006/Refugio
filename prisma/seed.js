require('dotenv').config()
const { PrismaClient } = require('@prisma/client')
const { Pool } = require('pg')
const { PrismaPg } = require('@prisma/adapter-pg')
const bcrypt = require('bcryptjs')

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

// ─── Core Data ────────────────────────────────────────────────────────────────

const ROLES = [
  { name: 'ADMIN', description: 'Administrador del Sistema con acceso total' },
  { name: 'USER', description: 'Usuario estándar con acceso limitado' },
]

/**
 * System permissions grouped by module.
 */
const PERMISSIONS = [
  // Users module
  { slug: 'users:view', description: 'Ver el módulo de usuarios en el menú' },
  { slug: 'users:read', description: 'Ver listado propio de usuarios' },
  { slug: 'users:read_all', description: 'Ver todos los usuarios del sistema' },
  { slug: 'users:create', description: 'Crear nuevos usuarios' },
  { slug: 'users:update', description: 'Editar información de usuarios' },
  { slug: 'users:delete', description: 'Eliminar o desactivar usuarios' },

  // Roles module
  { slug: 'roles:view', description: 'Ver el módulo de roles en el menú' },
  { slug: 'roles:read', description: 'Ver roles propios' },
  { slug: 'roles:read_all', description: 'Ver todos los roles del sistema' },
  { slug: 'roles:create', description: 'Crear nuevos roles' },
  { slug: 'roles:update', description: 'Editar roles existentes' },
  { slug: 'roles:delete', description: 'Eliminar roles del sistema' },

  // Geography module (States)
  { slug: 'geography:view', description: 'Ver el módulo de geografía en el menú' },
  { slug: 'geography:read', description: 'Ver estados' },
  { slug: 'geography:read_all', description: 'Ver todos los estados del sistema' },
  { slug: 'geography:create', description: 'Crear nuevos estados' },
  { slug: 'geography:update', description: 'Editar estados existentes' },
  { slug: 'geography:delete', description: 'Eliminar o desactivar estados' },

  // Refugees module
  { slug: 'refugees:view', description: 'Ver el módulo de refugiados en el menú' },
  { slug: 'refugees:read', description: 'Ver listado propio de refugiados' },
  { slug: 'refugees:read_all', description: 'Ver todos los refugiados del sistema' },
  { slug: 'refugees:create', description: 'Registrar nuevos refugiados' },
  { slug: 'refugees:update', description: 'Editar información de refugiados' },
  { slug: 'refugees:delete', description: 'Eliminar o desactivar refugiados' },
]

const ADMIN_USER = {
  firstName: 'Admin',
  lastName: 'Principal',
  email: 'admin@admin.starter',
  idCard: '000000000',
  password: 'admin123',
}

// ─── Geographic Catalogs ─────────────────────────────────────────────────────

const STATES = [
  { name: 'Distrito Capital', code: 'DC' },
  { name: 'Amazonas', code: 'AM' },
  { name: 'Anzoátegui', code: 'AN' },
  { name: 'Apure', code: 'AP' },
  { name: 'Aragua', code: 'AR' },
  { name: 'Barinas', code: 'BA' },
  { name: 'Bolívar', code: 'BO' },
  { name: 'Carabobo', code: 'CA' },
  { name: 'Cojedes', code: 'CO' },
  { name: 'Delta Amacuro', code: 'DA' },
  { name: 'Falcón', code: 'FA' },
  { name: 'Guárico', code: 'GU' },
  { name: 'Lara', code: 'LA' },
  { name: 'Mérida', code: 'ME' },
  { name: 'Miranda', code: 'MI' },
  { name: 'Monagas', code: 'MO' },
  { name: 'Nueva Esparta', code: 'NE' },
  { name: 'Portuguesa', code: 'PO' },
  { name: 'Sucre', code: 'SU' },
  { name: 'Táchira', code: 'TA' },
  { name: 'Trujillo', code: 'TR' },
  { name: 'La Guaira', code: 'LG' },
  { name: 'Yaracuy', code: 'YA' },
  { name: 'Zulia', code: 'ZU' },
]

const MUNICIPALITIES = [
  { stateCode: 'DC', name: 'Libertador' },
  { stateCode: 'AM', name: 'Atures' },
  { stateCode: 'AN', name: 'Simón Bolívar' },
  { stateCode: 'AP', name: 'San Fernando' },
  { stateCode: 'AR', name: 'Girardot' },
  { stateCode: 'BA', name: 'Barinas' },
  { stateCode: 'BO', name: 'Heres' },
  { stateCode: 'CA', name: 'Valencia' },
  { stateCode: 'CO', name: 'San Carlos' },
  { stateCode: 'DA', name: 'Tucupita' },
  { stateCode: 'FA', name: 'Miranda' },
  { stateCode: 'GU', name: 'Juan Germán Roscio' },
  { stateCode: 'LA', name: 'Iribarren' },
  { stateCode: 'ME', name: 'Libertador' },
  { stateCode: 'MI', name: 'Sucre' },
  { stateCode: 'MO', name: 'Maturín' },
  { stateCode: 'NE', name: 'Maneiro' },
  { stateCode: 'PO', name: 'Guanare' },
  { stateCode: 'SU', name: 'Sucre' },
  { stateCode: 'TA', name: 'San Cristóbal' },
  { stateCode: 'TR', name: 'Trujillo' },
  { stateCode: 'LG', name: 'Vargas' },
  { stateCode: 'YA', name: 'San Felipe' },
  { stateCode: 'ZU', name: 'Maracaibo' },
]

// ─── Seed Functions ───────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Iniciando seed del sistema...\n')

  // 1. Crear Roles
  console.log('📌 Creando roles...')
  const createdRoles = {}
  for (const role of ROLES) {
    const created = await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description },
      create: role,
    })
    createdRoles[role.name] = created
    console.log(`  ✓ Rol: ${created.name}`)
  }

  // 2. Crear Permisos
  console.log('\n📌 Creando permisos...')
  const createdPermissions = {}
  for (const perm of PERMISSIONS) {
    const created = await prisma.permission.upsert({
      where: { slug: perm.slug },
      update: { description: perm.description },
      create: perm,
    })
    createdPermissions[perm.slug] = created
    console.log(`  ✓ Permiso: ${created.slug}`)
  }

  // 3. Asignar todos los permisos al rol ADMIN
  console.log('\n📌 Asignando permisos al rol ADMIN...')
  const adminRole = createdRoles['ADMIN']
  for (const perm of Object.values(createdPermissions)) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: perm.id,
      },
    })
  }
  console.log(`  ✓ ${Object.keys(createdPermissions).length} permisos asignados a ADMIN`)

  // 4. Asignar permiso de lectura propio al rol USER
  console.log('\n📌 Asignando permisos al rol USER...')
  const userRole = createdRoles['USER']
  const userReadPerms = ['users:view', 'users:read', 'roles:view', 'roles:read', 'geography:view', 'geography:read', 'refugees:view', 'refugees:read']
  for (const slug of userReadPerms) {
    const perm = createdPermissions[slug]
    if (perm) {
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: userRole.id,
            permissionId: perm.id,
          },
        },
        update: {},
        create: {
          roleId: userRole.id,
          permissionId: perm.id,
        },
      })
    }
  }
  console.log(`  ✓ Permisos de lectura asignados a USER`)

  // 5. Crear usuario Admin
  console.log('\n📌 Creando usuario administrador...')
  const hashedPassword = await bcrypt.hash(ADMIN_USER.password, 10)
  const adminUser = await prisma.user.upsert({
    where: { email: ADMIN_USER.email },
    update: {
      firstName: ADMIN_USER.firstName,
      lastName: ADMIN_USER.lastName,
      password: hashedPassword,
      roleId: adminRole.id,
    },
    create: {
      firstName: ADMIN_USER.firstName,
      lastName: ADMIN_USER.lastName,
      email: ADMIN_USER.email,
      idCard: ADMIN_USER.idCard,
      password: hashedPassword,
      roleId: adminRole.id,
    },
  })
  console.log(`  ✓ Usuario Admin: ${adminUser.email} / admin123`)

  // 6. Crear Estados
  console.log('\n📌 Creando estados...')
  const createdStates = {}
  for (const st of STATES) {
    const created = await prisma.state.upsert({
      where: { code: st.code },
      update: { name: st.name },
      create: st,
    })
    createdStates[st.code] = created
    console.log(`  ✓ Estado: ${created.name} (${created.code})`)
  }

  // 7. Crear Municipios
  console.log('\n📌 Creando municipios...')
  for (const mun of MUNICIPALITIES) {
    const state = createdStates[mun.stateCode]
    if (!state) {
      console.log(`  ⚠ Estado ${mun.stateCode} no encontrado para ${mun.name}`)
      continue
    }
    const created = await prisma.municipality.upsert({
      where: {
        stateId_name: {
          stateId: state.id,
          name: mun.name,
        },
      },
      update: {},
      create: { name: mun.name, stateId: state.id },
    })
    console.log(`  ✓ Municipio: ${created.name} (${state.code})`)
  }

  console.log('\n✅ Seed completado exitosamente.\n')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('📋 Credenciales por defecto:')
  console.log('   Email:    admin@admin.starter')
  console.log('   Password: admin123')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
