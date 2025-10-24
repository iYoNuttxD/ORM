import { Sequelize, DataTypes, Model } from 'sequelize';

const sequelize = new Sequelize('ERP_ORM', 'root', 'PUC@1234', {
  host: 'localhost',
  dialect: 'mysql',
});

// Modelo: Departamento
class Departamento extends Model {}
Departamento.init(
  {
    id_depart: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: DataTypes.STRING(100),
    fk_Empresa_id_empresa: DataTypes.STRING(100),
    fk_Usuario_id_usuario: DataTypes.STRING(100),
    icone: DataTypes.STRING(100),
    cor: DataTypes.STRING(100),
  },
  {
    sequelize,
    tableName: 'Departamento',
    freezeTableName: true,
    timestamps: false,
  }
);

// Modelo: Atividade
class Atividade extends Model {}
Atividade.init(
  {
    id_atv: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nome: DataTypes.STRING(100),
    descricao: DataTypes.TEXT,
    prazo: DataTypes.DATEONLY,
    status: DataTypes.STRING(100),
    fk_Usuario_id_usuario: DataTypes.STRING(100),
  },
  {
    sequelize,
    tableName: 'Atividade',
    freezeTableName: true,
    timestamps: false,
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão bem-sucedida com o banco de dados.');

    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas criadas/atualizadas com sucesso.');

  } catch (error) {
    console.error('❌ Erro ao conectar ou sincronizar:', error);
  } finally {
    await sequelize.close();
    console.log('🔒 Conexão encerrada.');
  }
})();