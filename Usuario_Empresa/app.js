import { Sequelize, DataTypes, Model } from 'sequelize';

const sequelize = new Sequelize('ERP_ORM', 'root', 'PUC@1234', {
  host: 'localhost',
  dialect: 'mysql',
});

// Modelo: Empresa
class Empresa extends Model {}
Empresa.init(
  {
    id_empresa: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    senha: DataTypes.STRING(255),
    nome: DataTypes.STRING(100),
    cnpj: {
      type: DataTypes.STRING(18),
      unique: true,
    },
    fk_Usuario_id_usuario: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Empresa',
    freezeTableName: true,
    timestamps: false,
  }
);

// Modelo: Usuario
class Usuario extends Model {}
Usuario.init(
  {
    id_usuario: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    e_mail: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    senha: DataTypes.STRING(255),
    nome: DataTypes.STRING(100),
    telefone: DataTypes.CHAR(15),
    cpf: DataTypes.CHAR(11),
    data_nasc: DataTypes.DATEONLY,
    tipo: {
      type: DataTypes.ENUM('U', 'D', 'F', 'C', 'G'),
      defaultValue: 'U',
    },
    // FKs com mesmo tipo UUID do id_empresa
    fk_Empresa_id_empresa: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    fk_Departamento_id_depart: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    fk_Projeto_id_projeto: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    fk_Reuniao_id_reuniao: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    fk_Chat_id_chat: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'Usuario',
    freezeTableName: true,
    timestamps: false,
    indexes: [
      {
        unique: true,
        fields: ['e_mail', 'cpf'],
      },
    ],
  }
);

// Associações
Empresa.hasMany(Usuario, { foreignKey: 'fk_Empresa_id_empresa', sourceKey: 'id_empresa' });
Usuario.belongsTo(Empresa, { foreignKey: 'fk_Empresa_id_empresa', targetKey: 'id_empresa' });

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão bem-sucedida com o banco de dados.');
    
    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas Empresa e Usuario criadas/atualizadas com sucesso.');
  } catch (error) {
    console.error('❌ Erro ao conectar ou sincronizar:', error);
  } finally {
    await sequelize.close();
    console.log('🔒 Conexão encerrada.');
  }

})();
