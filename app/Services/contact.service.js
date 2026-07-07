const { ObjectId } = require("mongodb");

class ContactService {
  constructor(client) {
    this.Contact = client.db().collection("contacts");
  }

  // Trích xuất dữ liệu contact
  extractContactData(payload) {
    const contact = {
      name: payload.name,
      email: payload.email,
      address: payload.address,
      phone: payload.phone,
      favorite: payload.favorite,

      // Bổ sung
      like: payload.like,
      hobbies: payload.hobbies,
    };

    Object.keys(contact).forEach(
      (key) => contact[key] === undefined && delete contact[key]
    );

    return contact;
  }

  // Thêm mới contact
  async create(payload) {
    const contact = this.extractContactData(payload);

    const result = await this.Contact.findOneAndUpdate(
      { name: contact.name },
      {
        $set: {
          ...contact,
          favorite: contact.favorite === true,
          like: contact.like === true,
        },
      },
      {
        returnDocument: "after",
        upsert: true,
      }
    );

    return result;
  }

  // Lấy danh sách contact
  async find(filter) {
    const cursor = await this.Contact.find(filter);
    return await cursor.toArray();
  }

  // Tìm contact theo tên
  async findByName(name) {
    return await this.find({
      name: {
        $regex: new RegExp(name),
        $options: "i",
      },
    });
  }

  // Tìm contact theo ID
  async findById(id) {
    return await this.Contact.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  // Cập nhật contact
  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };

    const update = this.extractContactData(payload);

    const result = await this.Contact.findOneAndUpdate(
      filter,
      {
        $set: {
          ...update,
          like: update.like === true,
        },
      },
      {
        returnDocument: "after",
      }
    );

    return result;
  }

  // Xóa 1 contact
  async delete(id) {
    const result = await this.Contact.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });

    return result;
  }

  // Xóa tất cả
  async deleteAll() {
    const result = await this.Contact.deleteMany({});
    return result.deletedCount;
  }

  // Danh sách liên hệ yêu thích
  async findFavorite() {
    return await this.find({
      favorite: true,
    });
  }
}

module.exports = ContactService;