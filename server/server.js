require('dotenv').config();

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
 
// USE THE CODE
app.use(cors({
    origin: '*', // Allow all for now (update with Netlify URL later)
    credentials: true
}));






app.use(cors({
    origin: '*',
    credentials: true
}));
app.use('/uploads', express.static('uploads'));



// Create necessary folders
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

if (!fs.existsSync('data')) {
    fs.mkdirSync('data');
}

// Initialize resumes.json
const resumesFile = './data/resumes.json';
if (!fs.existsSync(resumesFile)) {
    fs.writeFileSync(resumesFile, JSON.stringify([]));
}

// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const fileTypes = /jpeg|jpg|png/;
        const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = fileTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: Images only!');
        }
    }
});

// HOME ROUTE - Test endpoint
app.get('/', (req, res) => {
    res.json({
        message: '✅ Resume Builder API is running!',
        status: 'online',
        endpoints: {
            createResume: 'POST /resume/create (with form-data)',
            getAllResumes: 'GET /resumes',
            getResumeById: 'GET /resume/:id'
        },
        storage: 'JSON file (data/resumes.json)'
    });
});

// Resume creation endpoint
app.post('/resume/create', upload.single('headshotImage'), (req, res) => {
    try {
        const {
            fullName,
            currentPosition,
            currentLength,
            currentTechnologies,
            workHistory
        } = req.body;

        const workArray = JSON.parse(workHistory);
        
        // Read existing resumes
        const resumes = JSON.parse(fs.readFileSync(resumesFile, 'utf8'));
        
        // Create new resume entry
        const newEntry = {
            id: Date.now(),
            fullName,
            currentPosition,
            currentLength,
            currentTechnologies,
            workHistory: workArray,
            image_url: `https://${req.get('host')}/uploads/${req.file.filename}`,
            createdAt: new Date().toISOString(),
            
        };

        // Add to array
        resumes.push(newEntry);
        
        // Write back to file
        fs.writeFileSync(resumesFile, JSON.stringify(resumes, null, 2));
        
        console.log('✅ Resume created:', newEntry.fullName);
        
        res.json({
            message: 'Resume created successfully',
            data: newEntry
        });
    } catch (error) {
        console.error('❌ Error creating resume:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get all resumes
app.get('/resumes', (req, res) => {
    try {
        const resumes = JSON.parse(fs.readFileSync(resumesFile, 'utf8'));
        res.json({ 
            count: resumes.length,
            resumes 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single resume by ID
app.get('/resume/:id', (req, res) => {
    try {
        const resumes = JSON.parse(fs.readFileSync(resumesFile, 'utf8'));
        const resume = resumes.find(r => r.id === parseInt(req.params.id));
        
        if (resume) {
            res.json({ resume });
        } else {
            res.status(404).json({ message: 'Resume not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log('═══════════════════════════════════════');
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🌐 API available at http://localhost:${PORT}`);
    console.log('═══════════════════════════════════════');
});