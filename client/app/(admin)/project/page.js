"use client"
import { useAddProject } from '@/hooks/useAddProject'; 
import ProjectDetails from '@/adminComponents/ProjectDetails';
import ProjectMedia from '@/adminComponents/ProjectMedia';
import BannerComponent from '../banner/page';

export default function AdminProjectPage() {
    const { 
        title, setTitle, 
        categories, addCategory, updateCategory, removeCategory,
        sections, addSection, updateSection, removeSection,
        pricingPlans, addPriceRow, updatePriceRow, removePriceRow,
        mainImage, secondaryImages, mapImages,
        handleMainImage, handleSecondaryImages, handleMapImages, removeImage,
        handleSubmit ,projectType, setProjectType
    } = useAddProject();

    return (
        <main className="max-w-7xl mx-auto p-6">
            <BannerComponent />
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <ProjectDetails 
                    title={title}
                    setTitle={setTitle}
                    projectType={projectType}

                    categories={categories}
                    addCategory={addCategory}
                    updateCategory={updateCategory}
                    removeCategory={removeCategory}
                   setProjectType={setProjectType}


                    sections={sections}
                    addSection={addSection}
                    updateSection={updateSection}
                    removeSection={removeSection}

                    pricingPlans={pricingPlans}
                    addPriceRow={addPriceRow}
                    updatePriceRow={updatePriceRow}
                    removePriceRow={removePriceRow}
                />


                <ProjectMedia 
                    mainImage={mainImage}
                    secondaryImages={secondaryImages}
                    mapImages={mapImages}
                    handleMainImage={handleMainImage}
                    handleSecondaryImages={handleSecondaryImages}
                    handleMapImages={handleMapImages}
                    removeImage={removeImage}
                    handleSubmit={handleSubmit} 

                />
                
            </form>
        </main>
    );
}