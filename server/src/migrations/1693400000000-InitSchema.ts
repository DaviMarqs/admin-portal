import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class InitSchema1693400000000 implements MigrationInterface {
  name = 'InitSchema1693400000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'name', type: 'varchar', length: '120', isNullable: false },
          {
            name: 'email',
            type: 'varchar',
            length: '160',
            isUnique: true,
            isNullable: false,
          },
          {
            name: 'password_hash',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'clients',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'name', type: 'varchar', length: '160', isNullable: false },
          { name: 'birth_date', type: 'date', isNullable: false },
          {
            name: 'cpf',
            type: 'char',
            length: '11',
            isUnique: true,
            isNullable: false,
          },
          { name: 'rg', type: 'varchar', length: '20', isNullable: false },
          { name: 'phone', type: 'varchar', length: '20', isNullable: false },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            isNullable: true,
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'addresses',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'client_id', type: 'int', isNullable: false },
          { name: 'street', type: 'varchar', length: '160' },
          { name: 'number', type: 'varchar', length: '20' },
          {
            name: 'complement',
            type: 'varchar',
            length: '120',
            isNullable: true,
          },
          { name: 'district', type: 'varchar', length: '120' },
          { name: 'city', type: 'varchar', length: '120' },
          { name: 'state', type: 'char', length: '2' },
          { name: 'zip_code', type: 'char', length: '8' },
        ],
      }),
      true,
    );

    await queryRunner.createForeignKey(
      'addresses',
      new TableForeignKey({
        columnNames: ['client_id'],
        referencedTableName: 'clients',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('addresses');
    await queryRunner.dropTable('clients');
    await queryRunner.dropTable('users');
  }
}
