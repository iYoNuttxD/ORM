import { Sequelize, DataTypes, Model } from 'sequelize';

const sequelize = new Sequelize('ERP_ORM', 'root', 'PUC@1234', {
  host: 'localhost',
  dialect: 'mysql',
});

class Meta extends Model {}
Meta.init(
  {
    id_meta: {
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
    fk_Departamento_id_depart: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'Meta',
    freezeTableName: true,
    timestamps: false,
  }
);

class Chat extends Model {}
Chat.init(
  {
    id_chat: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    fk_Empresa_id_empresa: {
      type: DataTypes.STRING(36),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'Chat',
    freezeTableName: true,
    timestamps: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão bem-sucedida com o banco de dados.');

    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas (Meta, Chat) criadas/atualizadas com sucesso.');

  } catch (error) {
    console.error('❌ Erro ao conectar ou sincronizar:', error);
  } finally {
    await sequelize.close();
    console.log('🔒 Conexão encerrada.');
  }
})();