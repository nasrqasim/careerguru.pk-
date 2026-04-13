import fs from 'fs';
import path from 'path';

let files = [];
const getAllFiles = function(dirPath, arrayOfFiles) {
  files = fs.readdirSync(dirPath)
  arrayOfFiles = arrayOfFiles || []
  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles)
    } else {
      if(file.endsWith('.js')) {
        arrayOfFiles.push(path.join(dirPath, "/", file))
      }
    }
  })
  return arrayOfFiles
}

const filesToProcess = getAllFiles(path.join(process.cwd(), 'app/dashboard'), []);

const colorMap = [
  ['bg-[#f8fafc]', 'bg-[#0F172A]'],
  ['bg-white', 'bg-[#1E1B4B]'],
  ['text-slate-900', 'text-[#E5E7EB]'],
  ['text-slate-800', 'text-[#E5E7EB]'],
  ['text-slate-700', 'text-[#E5E7EB]'],
  ['text-blue-700', 'text-[#A78BFA]'],
  ['text-blue-600', 'text-[#A78BFA]'],
  ['text-blue-400', 'text-[#A78BFA]'],
  ['bg-blue-700', 'bg-[#6366F1]'],
  ['bg-[#1E3A8A]', 'bg-[#6366F1]'],
  ['hover:bg-[#1E3A8A]', 'hover:bg-[#4F46E5]'],
  ['hover:text-blue-700', 'hover:text-[#A78BFA]'],
  ['hover:border-blue-200', 'hover:border-[#6366F1]'],
  ['hover:border-blue-400', 'hover:border-[#6366F1]'],
  ['bg-blue-50', 'bg-[#6366F1]/10'],
  ['border-slate-100', 'border-transparent'],
  ['border-slate-200', 'border-[#6366F1]/30'],
  ['border-slate-50', 'border-[#6366F1]/10'],
  ['bg-slate-50', 'bg-[#0F172A]'],
  ['bg-slate-100', 'bg-[#6366F1]/10'],
  ['text-slate-500', 'text-[#E5E7EB]/70'],
  ['text-slate-400', 'text-[#E5E7EB]/50'],
  ['text-slate-300', 'text-[#E5E7EB]/30'],
  ['to-[#1D4ED8]', 'to-[#1E1B4B]'],
  ['via-[#1E3A8A]', 'via-[#6366F1]'],
  ['bg-slate-900', 'bg-[#0F172A]'],
  ['text-blue-300', 'text-[#A78BFA]'],
  ['text-blue-200', 'text-[#E5E7EB]'],
  ['text-blue-100', 'text-[#E5E7EB]'],
  ['fill-blue-300', 'fill-[#A78BFA]'],
  ['border-blue-100', 'border-[#6366F1]/20'],
  ['bg-slate-950', 'bg-[#0F172A]']
];

const TEMPLATE_PREFIX = '___TMP___';

filesToProcess.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    colorMap.forEach(([oldStr, newStr], index) => {
      content = content.split(oldStr).join(`${TEMPLATE_PREFIX}${index}___`);
    });
    colorMap.forEach(([oldStr, newStr], index) => {
      content = content.split(`${TEMPLATE_PREFIX}${index}___`).join(newStr);
    });
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Processed ${filePath}`);
  }
});
