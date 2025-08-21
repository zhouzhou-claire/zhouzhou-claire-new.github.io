
// 调用Dify生成种植数据
async function generateData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true);
  }

  try {
    const res = await fetch('http://localhost:3001/api/planting/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 处理种植时间（兼容UTC时间格式）
      let plantingTime = data.data.planting_time;
      if (plantingTime && plantingTime.includes('Z')) {
        plantingTime = plantingTime.split('Z')[0];
      }
      
      // 处理农户信息
      let farmerInfo = data.data.farmer_info;
      if (farmerInfo && farmerInfo.includes(';')) {
        farmerInfo = farmerInfo.split(';')[0];
      }

      // 填充表单
      document.getElementById('batchNumber').value = data.data.batch_number || '';
      document.getElementById('medicineName').value = data.data.medicine_name || '';
      document.getElementById('plantingMethod').value = data.data.planting_method || '';
      document.getElementById('plantingTime').value = plantingTime || '';
      document.getElementById('plantingArea').value = data.data.planting_area || '';
      document.getElementById('farmerInfo').value = farmerInfo || '';

      showMessage('数据生成成功，可直接编辑表单内容');
    } else {
      showMessage(data.error || '生成失败', true);
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true);
  }
}

// 保存种植数据到数据库
async function saveToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('batchNumber').value;
  const medicineName = document.getElementById('medicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true);
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    planting_method: document.getElementById('plantingMethod').value,
    planting_time: document.getElementById('plantingTime').value,
    planting_area: parseFloat(document.getElementById('plantingArea').value) || 0,
    farmer_info: document.getElementById('farmerInfo').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/planting/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message);
      clearForm(); // 保存成功后清空表单
    } else {
      showMessage(data.error || '保存失败', true);
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true);
  }
}

// 清除种植表单
function clearForm() {
  document.getElementById('aiPrompt').value = '';
  document.getElementById('batchNumber').value = '';
  document.getElementById('medicineName').value = '';
  document.getElementById('plantingMethod').value = '';
  document.getElementById('plantingTime').value = '';
  document.getElementById('plantingArea').value = '';
  document.getElementById('farmerInfo').value = '';
  document.getElementById('statusMessage').className = 'status-message';
}

// 生成种苗处理数据
async function generateSeedlingData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'seedlingStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/seedling/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('seedlingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('seedlingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('propagationMaterial').value = data.data.propagation_material || '';
      document.getElementById('processingTime').value = data.data.processing_time || '';
      document.getElementById('processingMethod').value = data.data.processing_method || '';
      document.getElementById('processingInstructions').value = data.data.processing_instructions || '';

      showMessage('种苗处理数据生成成功，可直接编辑表单内容', false, 'seedlingStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'seedlingStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'seedlingStatusMessage');
  }
}

// 保存种苗处理数据到数据库
async function saveSeedlingToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('seedlingBatchNumber').value;
  const medicineName = document.getElementById('seedlingMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'seedlingStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    propagation_material: document.getElementById('propagationMaterial').value,
    processing_time: document.getElementById('processingTime').value,
    processing_method: document.getElementById('processingMethod').value,
    processing_instructions: document.getElementById('processingInstructions').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/seedling/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'seedlingStatusMessage');
      clearSeedlingForm();
    } else {
      showMessage(data.error || '保存失败', true, 'seedlingStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'seedlingStatusMessage');
  }
}

// 清除种苗处理表单
function clearSeedlingForm() {
  document.getElementById('seedlingBatchNumber').value = '';
  document.getElementById('seedlingMedicineName').value = '';
  document.getElementById('propagationMaterial').value = '';
  document.getElementById('processingTime').value = '';
  document.getElementById('processingMethod').value = '';
  document.getElementById('processingInstructions').value = '';
  document.getElementById('seedlingStatusMessage').className = 'status-message';
}

// 生成播种/移栽数据
async function generateSowingData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'sowingStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/sowing/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('sowingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('sowingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('sowingTime').value = data.data.time || '';
      document.getElementById('sowingMethod').value = data.data.sowing_method || '';
      document.getElementById('sowingAmount').value = data.data.sowing_amount || '';
      document.getElementById('transplantingAmount').value = data.data.transplanting_amount || '';

      showMessage('播种/移栽数据生成成功，可直接编辑表单内容', false, 'sowingStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'sowingStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'sowingStatusMessage');
  }
}

// 保存播种/移栽数据到数据库
async function saveSowingToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('sowingBatchNumber').value;
  const medicineName = document.getElementById('sowingMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'sowingStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    time: document.getElementById('sowingTime').value,
    sowing_method: document.getElementById('sowingMethod').value,
    sowing_amount: parseFloat(document.getElementById('sowingAmount').value) || 0,
    transplanting_amount: parseInt(document.getElementById('transplantingAmount').value) || 0
  };

  try {
    const res = await fetch('http://localhost:3001/api/sowing/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'sowingStatusMessage');
      clearSowingForm();
    } else {
      showMessage(data.error || '保存失败', true, 'sowingStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'sowingStatusMessage');
  }
}

// 清除播种/移栽表单
function clearSowingForm() {
  document.getElementById('sowingBatchNumber').value = '';
  document.getElementById('sowingMedicineName').value = '';
  document.getElementById('sowingTime').value = '';
  document.getElementById('sowingMethod').value = '';
  document.getElementById('sowingAmount').value = '';
  document.getElementById('transplantingAmount').value = '';
  document.getElementById('sowingStatusMessage').className = 'status-message';
}

// 生成灌溉数据
async function generateIrrigationData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'irrigationStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/irrigation/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('irrigationBatchNumber').value = data.data.batch_number || '';
      document.getElementById('irrigationMedicineName').value = data.data.medicine_name || '';
      document.getElementById('irrigationTime').value = data.data.irrigation_time || '';
      document.getElementById('irrigationMethod').value = data.data.irrigation_method || '';

      showMessage('灌溉数据生成成功，可直接编辑表单内容', false, 'irrigationStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'irrigationStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'irrigationStatusMessage');
  }
}

// 保存灌溉数据到数据库
async function saveIrrigationToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('irrigationBatchNumber').value;
  const medicineName = document.getElementById('irrigationMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'irrigationStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    irrigation_time: document.getElementById('irrigationTime').value,
    irrigation_method: document.getElementById('irrigationMethod').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/irrigation/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'irrigationStatusMessage');
      clearIrrigationForm();
    } else {
      showMessage(data.error || '保存失败', true, 'irrigationStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'irrigationStatusMessage');
  }
}

// 清除灌溉表单
function clearIrrigationForm() {
  document.getElementById('irrigationBatchNumber').value = '';
  document.getElementById('irrigationMedicineName').value = '';
  document.getElementById('irrigationTime').value = '';
  document.getElementById('irrigationMethod').value = '';
  document.getElementById('irrigationStatusMessage').className = 'status-message';
}

// 生成施肥数据
async function generateFertilizingData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'fertilizingStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/fertilizing/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('fertilizingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('fertilizingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('fertilizationMethod').value = data.data.fertilization_method || '';
      document.getElementById('fertilizerType').value = data.data.fertilizer_type || '';
      document.getElementById('applicationTime').value = data.data.application_time || '';
      document.getElementById('fertilizerAmount').value = data.data.fertilizer_amount_per_acre || '';
      document.getElementById('fertilizerUnit').value = data.data.unit || '';
      document.getElementById('registrationNumber').value = data.data.registration_number || '';
      document.getElementById('manufacturer').value = data.data.manufacturer || '';
      document.getElementById('productionDate').value = data.data.production_date || '';
      document.getElementById('purchaseDate').value = data.data.purchase_date || '';

      showMessage('施肥数据生成成功，可直接编辑表单内容', false, 'fertilizingStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'fertilizingStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'fertilizingStatusMessage');
  }
}

// 保存施肥数据到数据库
async function saveFertilizingToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('fertilizingBatchNumber').value;
  const medicineName = document.getElementById('fertilizingMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'fertilizingStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    fertilization_method: document.getElementById('fertilizationMethod').value,
    fertilizer_type: document.getElementById('fertilizerType').value,
    application_time: document.getElementById('applicationTime').value,
    fertilizer_amount_per_acre: parseFloat(document.getElementById('fertilizerAmount').value) || 0,
    unit: document.getElementById('fertilizerUnit').value,
    registration_number: document.getElementById('registrationNumber').value,
    manufacturer: document.getElementById('manufacturer').value,
    production_date: document.getElementById('productionDate').value,
    purchase_date: document.getElementById('purchaseDate').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/fertilizing/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'fertilizingStatusMessage');
      clearFertilizingForm();
    } else {
      showMessage(data.error || '保存失败', true, 'fertilizingStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'fertilizingStatusMessage');
  }
}

// 清除施肥表单
function clearFertilizingForm() {
  document.getElementById('fertilizingBatchNumber').value = '';
  document.getElementById('fertilizingMedicineName').value = '';
  document.getElementById('fertilizationMethod').value = '';
  document.getElementById('fertilizerType').value = '';
  document.getElementById('applicationTime').value = '';
  document.getElementById('fertilizerAmount').value = '';
  document.getElementById('fertilizerUnit').value = '';
  document.getElementById('registrationNumber').value = '';
  document.getElementById('manufacturer').value = '';
  document.getElementById('productionDate').value = '';
  document.getElementById('purchaseDate').value = '';
  document.getElementById('fertilizingStatusMessage').className = 'status-message';
}

// 生成除草数据
async function generateWeedingData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'weedingStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/weeding/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('weedingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('weedingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('mainWeedSpecies').value = data.data.main_weed_species || '';
      document.getElementById('weedingTime').value = data.data.weeding_time || '';
      document.getElementById('weedingMethod').value = data.data.weeding_method || '';
      document.getElementById('herbicideType').value = data.data.herbicide_type || '';
      document.getElementById('pesticideAmount').value = data.data.pesticide_amount_per_acre || '';
      document.getElementById('weeding_unit').value = data.data.unit || '';
      document.getElementById('pesticideRegNumber').value = data.data.pesticide_registration_number || '';
      document.getElementById('pesticideManufacturer').value = data.data.pesticide_manufacturer || '';
      document.getElementById('pesticideProdDate').value = data.data.pesticide_production_date || '';
      document.getElementById('pesticidePurchaseDate').value = data.data.pesticide_purchase_date || '';

      showMessage('除草数据生成成功，可直接编辑表单内容', false, 'weedingStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'weedingStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'weedingStatusMessage');
  }
}

// 保存除草数据到数据库
async function saveWeedingToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('weedingBatchNumber').value;
  const medicineName = document.getElementById('weedingMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'weedingStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    main_weed_species: document.getElementById('mainWeedSpecies').value,
    weeding_time: document.getElementById('weedingTime').value,
    weeding_method: document.getElementById('weedingMethod').value,
    herbicide_type: document.getElementById('herbicideType').value,
    pesticide_amount_per_acre: parseFloat(document.getElementById('pesticideAmount').value) || 0,
    unit: document.getElementById('weeding_unit').value,
    pesticide_registration_number: document.getElementById('pesticideRegNumber').value,
    pesticide_manufacturer: document.getElementById('pesticideManufacturer').value,
    pesticide_production_date: document.getElementById('pesticideProdDate').value,
    pesticide_purchase_date: document.getElementById('pesticidePurchaseDate').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/weeding/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'weedingStatusMessage');
      clearWeedingForm();
    } else {
      showMessage(data.error || '保存失败', true, 'weedingStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'weedingStatusMessage');
  }
}

// 清除除草表单
function clearWeedingForm() {
  document.getElementById('weedingBatchNumber').value = '';
  document.getElementById('weedingMedicineName').value = '';
  document.getElementById('mainWeedSpecies').value = '';
  document.getElementById('weedingTime').value = '';
  document.getElementById('weedingMethod').value = '';
  document.getElementById('herbicideType').value = '';
  document.getElementById('pesticideAmount').value = '';
  document.getElementById('weeding_unit').value = '';
  document.getElementById('pesticideRegNumber').value = '';
  document.getElementById('pesticideManufacturer').value = '';
  document.getElementById('pesticideProdDate').value = '';
  document.getElementById('pesticidePurchaseDate').value = '';
  document.getElementById('weedingStatusMessage').className = 'status-message';
}

// 生成生长调节剂数据
async function generateGrowthRegulatorData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'growthRegulatorStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/growth-regulator/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('grBatchNumber').value = data.data.batch_number || '';
      document.getElementById('grMedicineName').value = data.data.medicine_name || '';
      document.getElementById('grType').value = data.data.growth_regulator_type || '';
      document.getElementById('grApplicationTime').value = data.data.application_time || '';
      document.getElementById('grMethod').value = data.data.fertilization_method || '';
      document.getElementById('grAmount').value = data.data.fertilizer_amount_per_acre || '';
      document.getElementById('grUnit').value = data.data.unit || '';
      document.getElementById('grRegNumber').value = data.data.registration_number || '';
      document.getElementById('grManufacturer').value = data.data.manufacturer || '';
      document.getElementById('grProductionDate').value = data.data.production_date || '';
      document.getElementById('grPurchaseDate').value = data.data.purchase_date || '';

      showMessage('生长调节剂数据生成成功，可直接编辑表单内容', false, 'growthRegulatorStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'growthRegulatorStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'growthRegulatorStatusMessage');
  }
}

// 保存生长调节剂数据到数据库
async function saveGrowthRegulatorToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('grBatchNumber').value;
  const medicineName = document.getElementById('grMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'growthRegulatorStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    growth_regulator_type: document.getElementById('grType').value,
    application_time: document.getElementById('grApplicationTime').value,
    fertilization_method: document.getElementById('grMethod').value,
    fertilizer_amount_per_acre: parseFloat(document.getElementById('grAmount').value) || 0,
    unit: document.getElementById('grUnit').value,
    registration_number: document.getElementById('grRegNumber').value,
    manufacturer: document.getElementById('grManufacturer').value,
    production_date: document.getElementById('grProductionDate').value,
    purchase_date: document.getElementById('grPurchaseDate').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/growth-regulator/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'growthRegulatorStatusMessage');
      clearGrowthRegulatorForm();
    } else {
      showMessage(data.error || '保存失败', true, 'growthRegulatorStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'growthRegulatorStatusMessage');
  }
}

// 清除生长调节剂表单
function clearGrowthRegulatorForm() {
  document.getElementById('grBatchNumber').value = '';
  document.getElementById('grMedicineName').value = '';
  document.getElementById('grType').value = '';
  document.getElementById('grApplicationTime').value = '';
  document.getElementById('grMethod').value = '';
  document.getElementById('grAmount').value = '';
  document.getElementById('grUnit').value = '';
  document.getElementById('grRegNumber').value = '';
  document.getElementById('grManufacturer').value = '';
  document.getElementById('grProductionDate').value = '';
  document.getElementById('grPurchaseDate').value = '';
  document.getElementById('growthRegulatorStatusMessage').className = 'status-message';
}

// 生成病害防治数据
async function generateDiseaseData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'diseaseStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/disease/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('diseaseBatchNumber').value = data.data.batch_number || '';
      document.getElementById('diseaseMedicineName').value = data.data.medicine_name || '';
      document.getElementById('mainDiseaseTypes').value = data.data.main_disease_types || '';
      document.getElementById('hazardousParts').value = data.data.hazardous_parts || '';
      document.getElementById('preventionEndTime').value = data.data.prevention_end_time || '';
      document.getElementById('preventionMethod').value = data.data.prevention_method || '';
      document.getElementById('pesticideType').value = data.data.pesticide_type || '';
      document.getElementById('pesticideAmountPerAcre').value = data.data.pesticide_amount_per_acre || '';
      document.getElementById('disease_unit').value = data.data.unit || '';
      document.getElementById('pesticideRegistrationNumber').value = data.data.pesticide_registration_number || '';
      document.getElementById('pesticideManufacturer').value = data.data.pesticide_manufacturer || '';
      document.getElementById('pesticideProductionDate').value = data.data.pesticide_production_date || '';
      document.getElementById('pesticidePurchaseDate').value = data.data.pesticide_purchase_date || '';

      showMessage('病害防治数据生成成功，可直接编辑表单内容', false, 'diseaseStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'diseaseStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'diseaseStatusMessage');
  }
}

// 保存病害防治数据到数据库
async function saveDiseaseToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('diseaseBatchNumber').value;
  const medicineName = document.getElementById('diseaseMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'diseaseStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    main_disease_types: document.getElementById('mainDiseaseTypes').value,
    hazardous_parts: document.getElementById('hazardousParts').value,
    prevention_end_time: document.getElementById('preventionEndTime').value,
    prevention_method: document.getElementById('preventionMethod').value,
    pesticide_type: document.getElementById('pesticideType').value,
    pesticide_amount_per_acre: parseFloat(document.getElementById('pesticideAmountPerAcre').value) || 0,
    unit: document.getElementById('disease_unit').value,
    pesticide_registration_number: document.getElementById('pesticideRegistrationNumber').value,
    pesticide_manufacturer: document.getElementById('pesticideManufacturer').value,
    pesticide_production_date: document.getElementById('pesticideProductionDate').value,
    pesticide_purchase_date: document.getElementById('pesticidePurchaseDate').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/disease/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'diseaseStatusMessage');
      clearDiseaseForm();
    } else {
      showMessage(data.error || '保存失败', true, 'diseaseStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'diseaseStatusMessage');
  }
}

// 清除病害防治表单
function clearDiseaseForm() {
  document.getElementById('diseaseBatchNumber').value = '';
  document.getElementById('diseaseMedicineName').value = '';
  document.getElementById('mainDiseaseTypes').value = '';
  document.getElementById('hazardousParts').value = '';
  document.getElementById('preventionEndTime').value = '';
  document.getElementById('preventionMethod').value = '';
  document.getElementById('pesticideType').value = '';
  document.getElementById('pesticideAmountPerAcre').value = '';
  document.getElementById('disease_unit').value = '';
  document.getElementById('pesticideRegistrationNumber').value = '';
  document.getElementById('pesticideManufacturer').value = '';
  document.getElementById('pesticideProductionDate').value = '';
  document.getElementById('pesticidePurchaseDate').value = '';
  document.getElementById('diseaseStatusMessage').className = 'status-message';
}

// 生成虫害防治数据
async function generatePestData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'pestStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/pest-control/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('pestBatchNumber').value = data.data.batch_number || '';
      document.getElementById('pestMedicineName').value = data.data.medicine_name || '';
      document.getElementById('mainPestTypes').value = data.data.main_pest_types || '';
      document.getElementById('pest_hazardousParts').value = data.data.hazardous_parts || '';
      document.getElementById('preventionTime').value = data.data.prevention_time || '';
      document.getElementById('preventionMethod').value = data.data.prevention_method || '';
      document.getElementById('pesticideType').value = data.data.pesticide_type || '';
      document.getElementById('pesticideAmount').value = data.data.pesticide_amount_per_acre || '';
      document.getElementById('pesticideUnit').value = data.data.unit || '';
      document.getElementById('pesticideRegNumber').value = data.data.pesticide_registration_number || '';
      document.getElementById('pesticideManufacturer').value = data.data.pesticide_manufacturer || '';
      document.getElementById('pesticideProdDate').value = data.data.pesticide_production_date || '';
      document.getElementById('pesticidePurchaseDate').value = data.data.pesticide_purchase_date || '';
      document.getElementById('pesticidePurchaser').value = data.data.pesticide_purchaser || '';

      showMessage('虫害防治数据生成成功，可直接编辑表单内容', false, 'pestStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'pestStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'pestStatusMessage');
  }
}

// 保存虫害防治数据到数据库
async function savePestToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('pestBatchNumber').value;
  const medicineName = document.getElementById('pestMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'pestStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    main_pest_types: document.getElementById('mainPestTypes').value,
    hazardous_parts: document.getElementById('pest_hazardousParts').value,
    prevention_time: document.getElementById('preventionTime').value,
    prevention_method: document.getElementById('preventionMethod').value,
    pesticide_type: document.getElementById('pesticideType').value,
    pesticide_amount_per_acre: parseFloat(document.getElementById('pesticideAmount').value) || 0,
    unit: document.getElementById('pesticideUnit').value,
    pesticide_registration_number: document.getElementById('pesticideRegNumber').value,
    pesticide_manufacturer: document.getElementById('pesticideManufacturer').value,
    pesticide_production_date: document.getElementById('pesticideProdDate').value,
    pesticide_purchase_date: document.getElementById('pesticidePurchaseDate').value,
    pesticide_purchaser: document.getElementById('pesticidePurchaser').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/pest-control/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'pestStatusMessage');
      clearPestForm();
    } else {
      showMessage(data.error || '保存失败', true, 'pestStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'pestStatusMessage');
  }
}

// 清除虫害防治表单
function clearPestForm() {
  document.getElementById('pestBatchNumber').value = '';
  document.getElementById('pestMedicineName').value = '';
  document.getElementById('mainPestTypes').value = '';
  document.getElementById('pest_hazardousParts').value = '';
  document.getElementById('preventionTime').value = '';
  document.getElementById('preventionMethod').value = '';
  document.getElementById('pesticideType').value = '';
  document.getElementById('pesticideAmount').value = '';
  document.getElementById('pesticideUnit').value = '';
  document.getElementById('pesticideRegNumber').value = '';
  document.getElementById('pesticideManufacturer').value = '';
  document.getElementById('pesticideProdDate').value = '';
  document.getElementById('pesticidePurchaseDate').value = '';
  document.getElementById('pesticidePurchaser').value = '';
  document.getElementById('pestStatusMessage').className = 'status-message';
}

// 生成采收数据
async function generateHarvestData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'harvestStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/harvest/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('harvestBatchNumber').value = data.data.batch_number || '';
      document.getElementById('harvestMedicineName').value = data.data.medicine_name || '';
      document.getElementById('plantingBatchNumber').value = data.data.planting_batch_number || '';
      document.getElementById('harvestPart').value = data.data.harvest_part || '';
      document.getElementById('harvestTime').value = data.data.harvest_time || '';
      document.getElementById('harvestMethod').value = data.data.harvest_method || '';
      document.getElementById('harvestAreaAcre').value = data.data.harvest_area_acre || '';
      document.getElementById('harvestYield').value = data.data.harvest_yield || '';
      document.getElementById('imageData').value = data.data.image_data || '';

      showMessage('采收数据生成成功，可直接编辑表单内容', false, 'harvestStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'harvestStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'harvestStatusMessage');
  }
}

// 保存采收数据到数据库
async function saveHarvestToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('harvestBatchNumber').value;
  const medicineName = document.getElementById('harvestMedicineName').value;
  
  if (!batchNumber || !medicineName) {
    return showMessage('批次号和药材名称不能为空', true, 'harvestStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    planting_batch_number: document.getElementById('plantingBatchNumber').value,
    harvest_part: document.getElementById('harvestPart').value,
    harvest_time: document.getElementById('harvestTime').value,
    harvest_method: document.getElementById('harvestMethod').value,
    harvest_area_acre: parseFloat(document.getElementById('harvestAreaAcre').value) || 0,
    harvest_yield: parseFloat(document.getElementById('harvestYield').value) || 0,
    image_data: document.getElementById('imageData').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/harvest/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'harvestStatusMessage');
      clearHarvestForm();
    } else {
      showMessage(data.error || '保存失败', true, 'harvestStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'harvestStatusMessage');
  }
}

// 清除采收表单
function clearHarvestForm() {
  document.getElementById('harvestBatchNumber').value = '';
  document.getElementById('harvestMedicineName').value = '';
  document.getElementById('plantingBatchNumber').value = '';
  document.getElementById('harvestPart').value = '';
  document.getElementById('harvestTime').value = '';
  document.getElementById('harvestMethod').value = '';
  document.getElementById('harvestAreaAcre').value = '';
  document.getElementById('harvestYield').value = '';
  document.getElementById('imageData').value = '';
  document.getElementById('harvestStatusMessage').className = 'status-message';
}

// 生成加工数据
async function generateProcessingData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'processingStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/processing/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('processingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('processingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('processing_harvestBatchNumber').value = data.data.harvest_batch_number || '';
      document.getElementById('processingDate').value = data.data.processing_date || '';
      document.getElementById('processingGrade').value = data.data.processing_grade || '';
      document.getElementById('processingMethod').value = data.data.processing_method || '';
      document.getElementById('preProcessingWeight').value = data.data.pre_processing_weight_kg || '';
      document.getElementById('nonMedicinalWeight').value = data.data.non_medicinal_part_weight_kg || '';
      document.getElementById('postProcessingWeight').value = data.data.post_processing_total_weight_kg || '';

      showMessage('加工数据生成成功，可直接编辑表单内容', false, 'processingStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'processingStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'processingStatusMessage');
  }
}

// 保存加工数据到数据库
async function saveProcessingToDb() {
  // 获取表单值
  const batchNumber = document.getElementById('processingBatchNumber').value;
  const medicineName = document.getElementById('processingMedicineName').value;
  const harvestBatchNumber = document.getElementById('processing_harvestBatchNumber').value;
  
  if (!batchNumber || !medicineName || !harvestBatchNumber) {
    return showMessage('批次号、药材名称和采收批号不能为空', true, 'processingStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    batch_number: batchNumber,
    medicine_name: medicineName,
    harvest_batch_number: harvestBatchNumber,
    processing_date: document.getElementById('processingDate').value,
    processing_grade: document.getElementById('processingGrade').value,
    processing_method: document.getElementById('processingMethod').value,
    pre_processing_weight_kg: parseFloat(document.getElementById('preProcessingWeight').value) || 0,
    non_medicinal_part_weight_kg: parseFloat(document.getElementById('nonMedicinalWeight').value) || 0,
    post_processing_total_weight_kg: parseFloat(document.getElementById('postProcessingWeight').value) || 0
  };

  try {
    const res = await fetch('http://localhost:3001/api/processing/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'processingStatusMessage');
      clearProcessingForm();
    } else {
      showMessage(data.error || '保存失败', true, 'processingStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'processingStatusMessage');
  }
}

// 清除加工表单
function clearProcessingForm() {
  document.getElementById('processingBatchNumber').value = '';
  document.getElementById('processingMedicineName').value = '';
  document.getElementById('processing_harvestBatchNumber').value = '';
  document.getElementById('processingDate').value = '';
  document.getElementById('processingGrade').value = '';
  document.getElementById('processingMethod').value = '';
  document.getElementById('preProcessingWeight').value = '';
  document.getElementById('nonMedicinalWeight').value = '';
  document.getElementById('postProcessingWeight').value = '';
  document.getElementById('processingStatusMessage').className = 'status-message';
}

// 生成销售运输数据
async function generateSalesTransportData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true, 'salesTransportStatusMessage');
  }

  try {
    const res = await fetch('http://localhost:3001/api/sales-transport/generate-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const data = await res.json();

    if (data.success) {
      // 填充表单
      document.getElementById('transportMedicinalMaterial').value = data.data.medicinal_material || '';
      document.getElementById('sales_processingBatchNumber').value = data.data.processing_batch_number || '';
      document.getElementById('mofcomVarietyCode').value = data.data.mofcom_variety_code || '';
      document.getElementById('customerName').value = data.data.customer_name || '';
      document.getElementById('salesDate').value = data.data.sales_date || '';
      document.getElementById('salesQuantityKg').value = data.data.sales_quantity_kg || '';
      document.getElementById('enterpriseBarcode').value = data.data.enterprise_barcode || '';
      document.getElementById('taiwanRegionCode').value = data.data.taiwan_region_code || '';
      document.getElementById('customsCode').value = data.data.customs_code || '';
      document.getElementById('accompanyingDocumentNumber').value = data.data.accompanying_document_number || '';
      document.getElementById('transportationMethod').value = data.data.transportation_method || '';
      document.getElementById('securityMeasures').value = data.data.security_measures || '';
      document.getElementById('securityContractNumber').value = data.data.security_contract_number || '';
      document.getElementById('transportationTime').value = data.data.transportation_time || '';

      showMessage('销售运输数据生成成功，可直接编辑表单内容', false, 'salesTransportStatusMessage');
    } else {
      showMessage(data.error || '生成失败', true, 'salesTransportStatusMessage');
    }
  } catch (error) {
    showMessage('调用Dify接口失败: ' + error.message, true, 'salesTransportStatusMessage');
  }
}

// 保存销售运输数据到数据库
async function saveSalesTransportToDb() {
  // 获取表单值
  const medicinalMaterial = document.getElementById('transportMedicinalMaterial').value;
  const processingBatchNumber = document.getElementById('sales_processingBatchNumber').value;
  
  if (!medicinalMaterial || !processingBatchNumber) {
    return showMessage('药材名称和加工批号不能为空', true, 'salesTransportStatusMessage');
  }

  // 收集所有表单数据
  const formData = {
    medicinal_material: medicinalMaterial,
    processing_batch_number: processingBatchNumber,
    mofcom_variety_code: document.getElementById('mofcomVarietyCode').value,
    customer_name: document.getElementById('customerName').value,
    sales_date: document.getElementById('salesDate').value,
    sales_quantity_kg: parseFloat(document.getElementById('salesQuantityKg').value) || 0,
    enterprise_barcode: document.getElementById('enterpriseBarcode').value,
    taiwan_region_code: document.getElementById('taiwanRegionCode').value,
    customs_code: document.getElementById('customsCode').value,
    accompanying_document_number: document.getElementById('accompanyingDocumentNumber').value,
    transportation_method: document.getElementById('transportationMethod').value,
    security_measures: document.getElementById('securityMeasures').value,
    security_contract_number: document.getElementById('securityContractNumber').value,
    transportation_time: document.getElementById('transportationTime').value
  };

  try {
    const res = await fetch('http://localhost:3001/api/sales-transport/save-to-db', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    
    if (data.success) {
      showMessage(data.message, false, 'salesTransportStatusMessage');
      clearSalesTransportForm();
    } else {
      showMessage(data.error || '保存失败', true, 'salesTransportStatusMessage');
    }
  } catch (error) {
    showMessage('保存数据失败: ' + error.message, true, 'salesTransportStatusMessage');
  }
}

// 清除销售运输表单
function clearSalesTransportForm() {
  document.getElementById('transportMedicinalMaterial').value = '';
  document.getElementById('sales_processingBatchNumber').value = '';
  document.getElementById('mofcomVarietyCode').value = '';
  document.getElementById('customerName').value = '';
  document.getElementById('salesDate').value = '';
  document.getElementById('salesQuantityKg').value = '';
  document.getElementById('enterpriseBarcode').value = '';
  document.getElementById('taiwanRegionCode').value = '';
  document.getElementById('customsCode').value = '';
  document.getElementById('accompanyingDocumentNumber').value = '';
  document.getElementById('transportationMethod').value = '';
  document.getElementById('securityMeasures').value = '';
  document.getElementById('securityContractNumber').value = '';
  document.getElementById('transportationTime').value = '';
  document.getElementById('salesTransportStatusMessage').className = 'status-message';
}

// 生成所有表单数据并同步批次号
async function generateAllData() {
  const aiPrompt = document.getElementById('aiPrompt').value;
  if (!aiPrompt.trim()) {
    return showMessage('请输入AI提示词', true);
  }

  try {
    // 先生成种植信息，获取批次号
    const plantingRes = await fetch('http://localhost:3001/api/planting/generate-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ai_prompt: aiPrompt })
    });
    const plantingData = await plantingRes.json();
    
    if (!plantingData.success) {
      return showMessage('种植信息生成失败: ' + (plantingData.error || ''), true);
    }

    // 获取主批次号
    const mainBatchNumber = plantingData.data.batch_number || generateBatchNumber();
    const mainMedicineName = plantingData.data.medicine_name || '';
    
    // 填充种植表单
    fillPlantingForm(plantingData.data, mainBatchNumber);
    
    // 依次生成并填充其他表单
    await generateAndFillForm('seedling', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('sowing', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('irrigation', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('fertilizing', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('weeding', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('growthRegulator', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('disease', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('pestControl', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('harvest', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('processing', aiPrompt, mainBatchNumber, mainMedicineName);
    await generateAndFillForm('salesTransport', aiPrompt, mainBatchNumber, mainMedicineName);
    
    showMessage('所有表单数据生成成功，可直接编辑');
    
    // 设置批次号同步监听
    setupBatchNumberSync(mainBatchNumber);

  } catch (error) {
    showMessage('生成数据失败: ' + error.message, true);
  }
}

// 生成随机批次号（当接口未返回时使用）
function generateBatchNumber() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `YC${year}${month}${day}${random}`;
}

// 填充种植表单
function fillPlantingForm(data, batchNumber) {
  // 处理种植时间
  let plantingTime = data.planting_time;
  if (plantingTime && plantingTime.includes('Z')) {
    plantingTime = plantingTime.split('Z')[0];
  }
  
  // 处理农户信息
  let farmerInfo = data.farmer_info;
  if (farmerInfo && farmerInfo.includes(';')) {
    farmerInfo = farmerInfo.split(';')[0];
  }

  document.getElementById('batchNumber').value = batchNumber;
  document.getElementById('medicineName').value = data.medicine_name || '';
  document.getElementById('plantingMethod').value = data.planting_method || '';
  document.getElementById('plantingTime').value = plantingTime || '';
  document.getElementById('plantingArea').value = data.planting_area || '';
  document.getElementById('farmerInfo').value = farmerInfo || '';
}

// 生成并填充其他表单
async function generateAndFillForm(type, prompt, batchNumber, medicineName) {
  try {
    // 构建API端点URL
    const endpointMap = {
      'growthRegulator': 'growth-regulator',
      'pestControl': 'pest-control',
      'salesTransport': 'sales-transport'
    };
    const endpoint = endpointMap[type] || type;
    
    const res = await fetch(`http://localhost:3001/api/${endpoint}/generate-form`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ai_prompt: prompt })
    });
    const data = await res.json();

    if (data.success) {
      // 根据不同表单类型填充数据
      switch(type) {
        case 'seedling':
          document.getElementById('seedlingBatchNumber').value = batchNumber;
          document.getElementById('seedlingMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('propagationMaterial').value = data.data.propagation_material || '';
          document.getElementById('processingTime').value = data.data.processing_time || '';
          document.getElementById('processingMethod').value = data.data.processing_method || '';
          document.getElementById('processingInstructions').value = data.data.processing_instructions || '';
          break;
          
        case 'sowing':
          document.getElementById('sowingBatchNumber').value = batchNumber;
          document.getElementById('sowingMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('sowingTime').value = data.data.time || '';
          document.getElementById('sowingMethod').value = data.data.sowing_method || '';
          document.getElementById('sowingAmount').value = data.data.sowing_amount || '';
          document.getElementById('transplantingAmount').value = data.data.transplanting_amount || '';
          break;
          
        case 'irrigation':
          document.getElementById('irrigationBatchNumber').value = batchNumber;
          document.getElementById('irrigationMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('irrigationTime').value = data.data.irrigation_time || '';
          document.getElementById('irrigationMethod').value = data.data.irrigation_method || '';
          break;
          
        case 'fertilizing':
          document.getElementById('fertilizingBatchNumber').value = batchNumber;
          document.getElementById('fertilizingMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('fertilizationMethod').value = data.data.fertilization_method || '';
          document.getElementById('fertilizerType').value = data.data.fertilizer_type || '';
          document.getElementById('applicationTime').value = data.data.application_time || '';
          document.getElementById('fertilizerAmount').value = data.data.fertilizer_amount_per_acre || '';
          document.getElementById('fertilizerUnit').value = data.data.unit || '';
          document.getElementById('registrationNumber').value = data.data.registration_number || '';
          document.getElementById('manufacturer').value = data.data.manufacturer || '';
          document.getElementById('productionDate').value = data.data.production_date || '';
          document.getElementById('purchaseDate').value = data.data.purchase_date || '';
          break;
          
        case 'weeding':
          document.getElementById('weedingBatchNumber').value = batchNumber;
          document.getElementById('weedingMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('mainWeedSpecies').value = data.data.main_weed_species || '';
          document.getElementById('weedingTime').value = data.data.weeding_time || '';
          document.getElementById('weedingMethod').value = data.data.weeding_method || '';
          document.getElementById('herbicideType').value = data.data.herbicide_type || '';
          document.getElementById('pesticideAmount').value = data.data.pesticide_amount_per_acre || '';
          document.getElementById('weeding_unit').value = data.data.unit || '';
          document.getElementById('pesticideRegNumber').value = data.data.pesticide_registration_number || '';
          break;
          
        case 'growthRegulator':
          document.getElementById('grBatchNumber').value = batchNumber;
          document.getElementById('grMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('grType').value = data.data.growth_regulator_type || '';
          document.getElementById('grApplicationTime').value = data.data.application_time || '';
          document.getElementById('grMethod').value = data.data.fertilization_method || '';
          document.getElementById('grAmount').value = data.data.fertilizer_amount_per_acre || '';
          document.getElementById('grUnit').value = data.data.unit || '';
          break;
          
        case 'disease':
          document.getElementById('diseaseBatchNumber').value = batchNumber;
          document.getElementById('diseaseMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('mainDiseaseTypes').value = data.data.main_disease_types || '';
          document.getElementById('hazardousParts').value = data.data.hazardous_parts || '';
          document.getElementById('preventionEndTime').value = data.data.prevention_end_time || '';
          document.getElementById('preventionMethod').value = data.data.prevention_method || '';
          document.getElementById('pesticideType').value = data.data.pesticide_type || '';
          document.getElementById('pesticideAmountPerAcre').value = data.data.pesticide_amount_per_acre || '';
          document.getElementById('disease_unit').value = data.data.unit || '';
          break;
          
        case 'pestControl':
          document.getElementById('pestBatchNumber').value = batchNumber;
          document.getElementById('pestMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('mainPestTypes').value = data.data.main_pest_types || '';
          document.getElementById('pest_hazardousParts').value = data.data.hazardous_parts || '';
          document.getElementById('preventionTime').value = data.data.prevention_time || '';
          document.getElementById('preventionMethod').value = data.data.prevention_method || '';
          document.getElementById('pesticideType').value = data.data.pesticide_type || '';
          document.getElementById('pesticideAmount').value = data.data.pesticide_amount_per_acre || '';
          document.getElementById('pesticideUnit').value = data.data.unit || '';
          break;
          
        case 'harvest':
          document.getElementById('harvestBatchNumber').value = batchNumber;
          document.getElementById('harvestMedicineName').value = medicineName || data.data.medicine_name || '';
          document.getElementById('plantingBatchNumber').value = batchNumber;
          document.getElementById('harvestPart').value = data.data.harvest_part || '';
          document.getElementById('harvestTime').value = data.data.harvest_time || '';
          document.getElementById('harvestMethod').value = data.data.harvest_method || '';
          document.getElementById('harvestAreaAcre').value = data.data.harvest_area_acre || '';
          document.getElementById('harvestYield').value = data.data.harvest_yield || '';
          break;
          
        case 'processing':
      document.getElementById('processingBatchNumber').value = data.data.batch_number || '';
      document.getElementById('processingMedicineName').value = data.data.medicine_name || '';
      document.getElementById('processing_harvestBatchNumber').value = data.data.harvest_batch_number || '';
      document.getElementById('processingDate').value = data.data.processing_date || '';
      document.getElementById('processingGrade').value = data.data.processing_grade || '';
      document.getElementById('processingMethod').value = data.data.processing_method || '';
      document.getElementById('preProcessingWeight').value = data.data.pre_processing_weight_kg || '';
      document.getElementById('nonMedicinalWeight').value = data.data.non_medicinal_part_weight_kg || '';
      document.getElementById('postProcessingWeight').value = data.data.post_processing_total_weight_kg || '';
          break;
          
        case 'salesTransport':
          document.getElementById('transportMedicinalMaterial').value = data.data.medicinal_material || '';
          document.getElementById('sales_processingBatchNumber').value = data.data.processing_batch_number || '';
          document.getElementById('mofcomVarietyCode').value = data.data.mofcom_variety_code || '';
          document.getElementById('customerName').value = data.data.customer_name || '';
          document.getElementById('salesDate').value = data.data.sales_date || '';
          document.getElementById('salesQuantityKg').value = data.data.sales_quantity_kg || '';
          document.getElementById('enterpriseBarcode').value = data.data.enterprise_barcode || '';
          document.getElementById('taiwanRegionCode').value = data.data.taiwan_region_code || '';
          document.getElementById('customsCode').value = data.data.customs_code || '';
          document.getElementById('accompanyingDocumentNumber').value = data.data.accompanying_document_number || '';
          document.getElementById('transportationMethod').value = data.data.transportation_method || '';
          document.getElementById('securityMeasures').value = data.data.security_measures || '';
          document.getElementById('securityContractNumber').value = data.data.security_contract_number || '';
          document.getElementById('transportationTime').value = data.data.transportation_time || '';
          break;
      }
    }
  } catch (error) {
    console.log(`生成${type}表单数据失败:`, error);
  }
}

// 设置批次号同步
function setupBatchNumberSync(initialBatchNumber) {
  // 所有批次号输入框的ID列表
  const batchNumberIds = [
    'batchNumber',
    'seedlingBatchNumber',
    'sowingBatchNumber',
    'irrigationBatchNumber',
    'fertilizingBatchNumber',
    'weedingBatchNumber',
    'grBatchNumber',
    'diseaseBatchNumber',
    'pestBatchNumber',
    
  ];
  
  // 为每个批次号输入框添加事件监听
  batchNumberIds.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      // 初始化值
      if (!element.value) {
        element.value = initialBatchNumber;
      }
      
      // 添加输入事件监听
      element.addEventListener('input', function() {
        const newValue = this.value;
        // 同步更新所有批次号
        batchNumberIds.forEach(targetId => {
          const targetElement = document.getElementById(targetId);
          if (targetElement && targetElement.value !== newValue) {
            targetElement.value = newValue;
          }
        });
      });
    }
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  // 可以在这里添加初始化逻辑
  console.log('种植数据管理系统加载完成');
});
