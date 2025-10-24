import { Sequelize, DataTypes, Model } from 'sequelize';

const sequelize = new Sequelize('ERP_ORM', 'root', 'PUC@1234', {
  host: 'localhost',
  dialect: 'mysql',
});

class Projeto extends Model {}
Projeto.init(
  {
    id_projeto: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    prazo: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    fk_Departamento_id_depart: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Projeto',
    freezeTableName: true,
    timestamps: false,
  }
);

class Log extends Model {}
Log.init(
  {
    id_log: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    arquivo: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    fk_Empresa_id_empresa: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Log',
    freezeTableName: true,
    timestamps: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log(' Conexão bem-sucedida com o banco de dados.');
    await sequelize.sync({ alter: true });
    console.log(' Tabelas (Projeto, Log) criadas/atualizadas com sucesso.');
  } catch (error) {
    console.error(' Erro ao conectar ou sincronizar:', error);
  } finally {
    await sequelize.close();
    console.log(' Conexão encerrada.');
  }
})();

