import { Sequelize, DataTypes, Model } from 'sequelize';

// Conexão com o banco de dados
const sequelize = new Sequelize('ERP_ORM', 'root', 'PUC@1234', {
  host: 'localhost',
  dialect: 'mysql',
});

// Modelo: Reuniao
class Reuniao extends Model {}
Reuniao.init(
  {
    id_reuniao: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descricao: DataTypes.TEXT,
    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    fk_Empresa_id_empresa: {
      type: DataTypes.STRING(36),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'Reuniao',
    freezeTableName: true,
    timestamps: false,
  }
);

// Modelo: Aviso
class Aviso extends Model {}
Aviso.init(
  {
    id_aviso: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descricao: DataTypes.TEXT,
    prioridade: {
      type: DataTypes.ENUM('BAIXA', 'MEDIA', 'ALTA'),
      allowNull: false,
      defaultValue: 'MEDIA',
    },
    fk_Empresa_id_empresa: {
      type: DataTypes.STRING(36),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'Aviso',
    freezeTableName: true,
    timestamps: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão bem-sucedida com o banco de dados.');

    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas Reuniao e Aviso criadas/atualizadas com sucesso.');

  } catch (error) {
    console.error('❌ Erro ao conectar ou sincronizar:', error);
  } finally {
    await sequelize.close();
    console.log('🔒 Conexão encerrada.');
  }
})();
