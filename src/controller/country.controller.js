import Country from '../models/Country.js';

class CountryController {
  async findAll(_req, res) {
    try {
      const countries = await Country.find().sort({ createdAt: -1 });
      res.status(200).json(countries);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error.message });
    }
  }

  async findOne(req, res) {
    try {
      const country = await Country.findById(req.params.id);
      if (!country) return res.status(404).json({ message: 'Country not found' });
      res.status(200).json(country);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const country = new Country(req.body);
      await country.save();
      res.status(201).json(country);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async update(req, res) {
    try {
      const country = await Country.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!country) return res.status(404).json({ message: 'Country not found' });
      res.status(200).json(country);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async delete(req, res) {
    try {
      const country = await Country.findByIdAndDelete(req.params.id);
      if (!country) return res.status(404).json({ message: 'Country not found' });
      res.status(200).json({ message: 'Country deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default new CountryController();