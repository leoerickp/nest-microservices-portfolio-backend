export enum RabbitMQ {
    UserQueue = 'users',
    RoleQueue = 'roles',
}

export enum UserMSG {
    CREATE = 'CREATE_USER',
    FIND_ALL = 'FIND_USERS',
    FIND_ONE = 'FIND_USER',
    UPDATE = 'UPDATE_USER',
    DELETE = 'DELETE_USER',
    VALID_USER = 'VALID_USER',
    SEED = 'SEED_USER',
}

export enum RoleMSG {
    CREATE = 'CREATE_ROLE',
    FIND_ALL = 'FIND_ROLES',
    FIND_ONE = 'FIND_ROLE',
    UPDATE = 'UPDATE_ROLE',
    DELETE = 'DELETE_ROLE',
    SEED = 'SEED_ROLE',
}
export enum HardSkillMSG {
    CREATE = 'CREATE_HARDSKILL',
    FIND_ALL = 'FIND_HARDSKILLS',
    FIND_ONE = 'FIND_HARDSKILL',
    UPDATE = 'UPDATE_HARDSKILL',
    DELETE = 'DELETE_HARDSKILL',
    SEED = 'SEED_HARDSKILL',
}

